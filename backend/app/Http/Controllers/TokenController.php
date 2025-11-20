<?php

namespace App\Http\Controllers;

use App\Models\Token;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TokenController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request, int $branch_id, int $counter_id, int $service_id, int $user_id)
    {
        try {

            $existing_token = Token::where('user_id', $user_id)->where('branch_id', $branch_id)->where('service_id', $service_id)->whereIn('status', ['waiting', 'inprogress'])->exists();

            if ($existing_token) {
                return response()->json([
                    'status' => false,
                    'message' => 'Token already exist for this service',
                ], 400);
            }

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

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }

    }

    public function updateStatus(int $id, string $status)
    {
        try {
            $token = Token::find($id);

            if (!$token) {
                return response()->json([
                    'status' => false,
                    'message' => 'Token does not exist'
                ], 404);
            }

            $token->status = $status;
            $token->save();
            return response()->json([
                'status' => true,
                'message' => 'Status updated successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error',
                'error' => $e->getMessage()
            ], 400);
        }
    }

    public function redirect(int $id)
    {
        try {
            $token = Token::find($id);
            if (!$token) {
                return response()->json([
                    'status' => false,
                    'message' => 'Token does not exist'
                ], 404);
            }

            $flag = in_array($token->status, ['completed', 'cancelled', 'noshow']);

            if ($flag) {
                return response()->json([
                    'status' => false,
                    'message' => 'Cannot be redirected',
                ], 400);
            }

            $token->redirected = true;
            $token->save();

            return response()->json([
                'status' => true,
                'message' => 'Token redirected successfully',
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error',
                'error' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function getNextToken(string $counterId)
    {
        $token = Token::with(['user', 'branch', 'counter', 'service'])
            ->where('counter_id', $counterId)
            ->where('status', 'waiting')
            ->orderBy('number', 'asc')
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
        $tokens = Token::where('counter_id', $counterId)->where('status', 'waiting')->get();
        if (!$tokens) {
            return response()->json([
                'status' => false,
                'message' => 'No token exists'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'tokens' => $tokens
        ], 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Token $token)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Token $token)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Token $token)
    {
        //
    }
}
