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

        $user = Auth::user()->load('employees'); //load will add related employee data. 

    
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Unauthenticated'
            ], 401);
        }

        if ($user->is_employee == false) {
            $userRole = 'user';
        } else {
            if ($user->employees->role == 'admin') {
                $userRole = 'admin';
            } else if ($user->employees->role == 'manager') {
                $userRole = 'manager';
            } else if ($user->employees->role == 'service_agent') {
                $userRole = 'service_agent';
            }
        }


        if ($role != $userRole) {
            return response()->json([
                'status' => false,
                'message' => 'Unauthorised'
            ], 403);
        }

        return $next($request);
    }
}
