<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Token;
use App\Models\Counter;
use App\Models\User;
use App\Notifications\TicketAssignedNotification;
use App\Notifications\WebPushNotification;
use http\Env\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TokenController extends Controller
{

    public function show($id): JsonResponse
    {
        $token = Token::with(['user', 'counter'])->find($id);

        return response()->json([
            'status' => true,
            'token' => $token
        ], 200);
    }


    public function store(Request $request): JsonResponse
    {

        $existing_token = Token::where('user_id', $request->user_id)->where('branch_id', $request->branch_id)->where('service_id', $request->service_id)->whereIn('status', ['waiting', 'inprogress'])->exists();

        if ($existing_token) {
            return response()->json([
                'status' => false,
                'message' => 'Token already exists for this service',
            ], 400);
        }


        $last_token = Token::where('branch_id', $request->branch_id)
            ->whereDate('ndate', now('Asia/Karachi')->toDateString())
            ->max('number');

        $new_token = $last_token ? $last_token + 1 : 1;

        $token = Token::create([
            'number' => $new_token,
            'branch_id' => $request->branch_id,
            'ndate' => now()->toDateString(),
            'user_id' => $request->user_id,
            'service_id' => $request->service_id,
            'counter_id' => $request->counter_id,
        ]);

        return response()->json([
            'status' => true,
            'token' => $token
        ], 200);

    }

    public function update(int $id, Request $request): JsonResponse
    {

        $token = Token::find($id);

        $token->status = $request->tokenStatus;
        $token->save();

        return response()->json([
            'status' => true,
            'message' => 'Status updated successfully'
        ], 200);

    }


    public function getCurrentToken($counterId)
    {

        $token = Token::where('counter_id', $counterId)
            ->whereIn('status', ['inprogress', 'waiting'])
            ->first();


        return response()->json([
            'status' => true,
            'token' => $token,
            'token_number' => $token->number,
        ], 200);

    }


    public function redirect(int $id, Request $request)
    {

        $token = Token::find($id);
        $user = User::find($token->user_id);
        $manager = Employee::with('user')->where('role', 'manager')->where('branch_id', $token->branch_id)->first();
        $counter = Counter::find($token->counter_id);


        $token->redirected = true;
        $token->status = 'waiting';
        $token->redirect_reason = $request->redirect_reason;
        $token->save();

        // $manager->user->notify(new WebPushNotification(
        //     "New Redirect",
        //     "Token has been redirected from counter no " . $counter->number,
        // ));

        // $user->notify(new WebPushNotification(
        //     $user->first_name . ' ' . $user->last_name,
        //     "Your token is in redirect process"
        // ));

        return response()->json([
            'status' => true,
            'message' => 'Token redirected successfully',
        ], 200);

    }


    public function assignToken($counterId, $tokenId) // Redirecting Token
    {

        $token = Token::find($tokenId);
        $counter = Counter::find($counterId);
        $user = User::find($token->user_id);


        // Assign token
        $token->counter_id = $counterId;
        $token->redirected = 0;
        $token->redirect_reason = null;
        $token->save();


        // $user->notify(new WebPushNotification(
        //     $user->first_name . ' ' . $user->last_name,
        //     "You have been Re-Assigned to counter no " . $counter->number,
        // ));


        return response()->json([
            'status' => true,
            'message' => 'Token redirected successfully'
        ], 200);
    }


    /**
     * Display the specified resource.
     */
    public function getNextToken(string $counterId)
    {
        $token = Token::with(['user', 'branch', 'counter', 'service'])
            ->where('counter_id', $counterId)
            ->whereIn('status', ['inprogress', 'waiting'])
            ->where('redirected', false)
            ->orderByRaw("FIELD(status, 'inprogress', 'waiting') ASC") // Force 'inprogress' to the top
            ->orderBy('number', 'asc') // Then sort by token number
            ->first();

        if (!$token) {
            return response()->json([
                'status' => false,
                'message' => 'No token exists'
            ], 404);
        }

        $token->status = 'inprogress';
        $token->save();

        return response()->json([
            'status' => true,
            'token' => $token
        ]);

    }


    public function getQueue(string $counterId)
    {

        $tokens = Token::with(['user', 'service'])->where('counter_id', $counterId)
            ->where('status', 'waiting')
            ->where('redirected', false)
            ->get();

        if ($tokens->isEmpty()) {
            return response()->json([
                'status' => true,
                'message' => 'Queue is empty'
            ], 200);
        }

        $currentlyServing = Token::where('counter_id', $counterId)->where('status', 'inprogress')->first();

        return response()->json([
            'status' => true,
            'tokens' => $tokens,
            'currently_serving' => $currentlyServing
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function getRedirectedTokens(string $id)
    {
        $token = Token::with(['user', 'counter', 'service'])->where('branch_id', $id)->whereNot('status', 'cancelled')->where('redirected', true)->get();

        return response()->json([
            'token' => $token,
            'status' => true
        ], 200);

    }


    public function getCountersOfferingServiceOfToken(string $branchId, string $tokenId)
    {

        $token = Token::with('service')->find($tokenId);


        $counters = Counter::where('branch_id', $branchId)
            ->where('status', 'active')
            ->whereHas('services', function ($q) use ($token) {
                $q->where('service_id', $token->service_id);
            })
            ->get();


        $remainingCounters = $counters->reject(function ($counter) use ($token) {
            return $counter->id == $token->counter_id;
        });

        if ($remainingCounters->isEmpty()) {
            return response()->json([
                'message' => 'No counter exists',
                'status' => false
            ], 404);
        }


        return response()->json([
            'counters' => $remainingCounters->values(),
            'status' => true
        ], 200);


    }


    /**
     * Remove the specified resource from storage.
     */
    public function getMyTokens($userId)
    {

        $tokens = Token::with('branch', 'counter', 'service')->where('user_id', $userId)->whereIn('status', ['waiting', 'inprogress'])->get();
        if (!$tokens) {
            return response()->json([
                'status' => true,
                'message' => 'User has currently no token',
            ], 200);
        }

        return response()->json([
            'tokens' => $tokens,
            'status' => true
        ], 200);

    }

    public function tokensBookedToday($branchId): JsonResponse
    {
        $tokens = Token::where('branch_id', $branchId)->get();
        return response()->json([
            'tokens' => $tokens,
            'status' => true
        ], 200);
    }
}
