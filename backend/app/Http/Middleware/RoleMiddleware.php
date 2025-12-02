<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth; // Required for using Auth::user()

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  $role  // <-- This is the crucial fix for the "Target class [role] does not exist" error
     * @return \Symfony\Component\HttpFoundation\Response
     */
    public function handle(Request $request, Closure $next, $role): Response
    {
        $userRole = '';

        $user = Auth::user()->load('employees');

        // 1. Check for Authentication
        if (!$user) {
            // The user is not logged in.
            return response()->json([
                'status' => false,
                'message' => 'Unauthenticated'
            ], 401);
        }

        // 2. Determine the User's Role
        if ($user->is_employee == false) {
            $userRole = 'user';
        } else {
            // Check employee role via the employee relationship
            if ($user->employees->role == 'admin') {
                $userRole = 'admin';
            } else if ($user->employees->role == 'manager') {
                $userRole = 'manager';
            } else if ($user->employees->role == 'service_agent') {
                $userRole = 'service_agent';
            }
            // Add a default case for employees if their role isn't explicitly listed
            // else {
            //     $userRole = 'employee';
            // }
        }

        // 3. Check for Authorization
        // Compare the required role ($role from the route) with the actual user role ($userRole)
        if ($role != $userRole) {
            return response()->json([
                'status' => false,
                'message' => 'Unauthorised'
            ], 403); // Use 403 Forbidden for Authorization failures
        }

        // If authorized, proceed with the request
        return $next($request);
    }
}
