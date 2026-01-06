<?php

namespace App\Http\Controllers;

use App\Models\FcmToken;
use Illuminate\Http\Request;

class FcmController extends Controller
{
    public function updateToken(Request $request)
    {
        try {
            $request->validate([
                'user_id' => 'required|exists:users,id',
                'token' => 'required|string',
            ]);

            // Use updateOrCreate to prevent duplicate tokens for the same device
            FcmToken::updateOrCreate(
                ['token' => $request->token],
                ['user_id' => $request->user_id]
            );

            return response()->json(['message' => 'Token stored successfully.']);
        } catch (\Exception $e) {
            return response()->json([
                'message' => "Server Error",
                'error' => $e->getMessage()
            ], 500);
        }


    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
