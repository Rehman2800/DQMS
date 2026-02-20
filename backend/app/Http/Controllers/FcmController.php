<?php

namespace App\Http\Controllers;

use App\Models\FcmToken;
use Illuminate\Http\Request;

class FcmController extends Controller
{
    public function updateToken(Request $request)
    {
        $request->validate([
            'token' => 'required|string',
        ]);

        $token = $request->token;
        $userId = $request->user_id;

        // 1. Remove this token from ANY other user first
        // This prevents User B from receiving User A's notifications
        FcmToken::where('token', $token)
            ->where('user_id', '!=', $userId)
            ->delete();

        // 2. Update or Create the token for the current user
        FcmToken::updateOrCreate(
            ['user_id' => $userId, 'token' => $token],
            ['last_used_at' => now()]
        );

        return response()->json(['message' => 'Token updated successfully']);
    }

}
