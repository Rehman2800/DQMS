<?php

namespace App\Http\Controllers;

use App\Models\Token;
use App\Models\Counter;
use App\Models\User;
use App\Notifications\TicketAssignedNotification;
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


    public function store(int $branch_id, int $counter_id, int $service_id, int $user_id): JsonResponse
    {

        $existing_token = Token::where('user_id', $user_id)->where('branch_id', $branch_id)->where('service_id', $service_id)->whereIn('status', ['waiting', 'inprogress'])->exists();

        if ($existing_token) {
            return response()->json([
                'status' => false,
                'message' => 'Token already exists for this service',
            ], 400);
        }

        $isCounterOfferingService = Counter::whereHas('services', function ($q) use ($service_id) {
            $q->where('service_id', $service_id);
        })->find($counter_id);


        $last_token = Token::where('branch_id', $branch_id)->where('ndate', now()->toDateString())->max('number');
        $new_token = $last_token ? $last_token + 1 : 1;

        $token = Token::create([
            'number' => $new_token,
            'branch_id' => $branch_id,
            'ndate' => now()->toDateString(),
            'user_id' => $user_id,
            'service_id' => $service_id,
            'counter_id' => $counter_id,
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

        $token = Token::where('counter_id', $counterId)->where('status', 'inprogress')->first();


        return response()->json([
            'status' => true,
            'token' => $token,
            'token_number' => $token->number,
        ], 200);

    }


    public function redirect(int $id, Request $request)
    {

        $token = Token::find($id);


        $token->redirected = true;
        $token->status = 'waiting';
        $token->redirect_reason = $request->redirect_reason;
        $token->save();

        return response()->json([
            'status' => true,
            'message' => 'Token redirected successfully',
        ], 200);

    }


    public function assignToken($counterId, $tokenId)
    {

        $token = Token::find($tokenId);
        $counter = Counter::find($counterId);

        // Assign token
        $token->counter_id = $counterId;
        $token->redirected = 0;
        $token->redirect_reason = null;
        $token->save();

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
        try {
            $token = Token::with(['user', 'counter', 'service'])->where('branch_id', $id)->whereNot('status', 'cancelled')->where('redirected', true)->get();

            if (!$token) {
                return response()->json([
                    'status' => false,
                    'message' => 'No token redirected',
                ], 404);
            }

            return response()->json([
                'token' => $token,
                'status' => true
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error',
                'error' => $e->getMessage()
            ], 400);
        }
    }


    public function getCountersOfferingServiceOfToken(string $branchId, string $tokenId)
    {
        try {

            $token = Token::with('service')->find($tokenId);
            if (!$token) {
                return response()->json([
                    'message' => 'Token does not exist',
                    'status' => false
                ], 404);
            }

            $counters = Counter::where('branch_id', $branchId)
                ->where('status', 'active')
                ->whereHas('services', function ($q) use ($token) {
                    $q->where('service_id', $token->service_id);
                })
                ->get();

            if (!$counters) {
                return response()->json([
                    'message' => 'No counter exists',
                    'status' => false
                ], 404);
            }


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

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Server Error',
                'error' => $e->getMessage(),
                'status' => false
            ]);
        }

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
}
