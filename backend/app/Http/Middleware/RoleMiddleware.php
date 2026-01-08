<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth; // Required for using Auth::user()

class RoleMiddleware
{

    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = Auth::user()->load('employees');


        $userRole = 'user';

        if ($user->is_employee) {

            if ($user->employees) {
                $userRole = $user->employees->role;
            }
        }

        if (!in_array($userRole, $roles)) {
            return response()->json([
                'status' => false,
                'role' => $userRole,
                'message' => 'Unauthorised.'
            ], 403);
        }

        return $next($request);
    }}
