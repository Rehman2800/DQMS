<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateUserRequest;
use App\Http\Requests\UserStoreRequest;
use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Password as PasswordBroker;
use App\Models\User;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $userList = User::get();

        if ($userList->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'no user exist'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'users' => $userList
        ], 200);
    }

    /**
     * Register a new user
     */

    public function store(UserStoreRequest $request): JsonResponse
    {

        // Store the image
        if ($request->file('profile_pic')) {
            $image = $request->file('profile_pic');
            $filename = time() . '_' . $image->getClientOriginalName();
            $path = $image->storeAs('images', $filename, 'public');
        }

        // 3. Create the user with validated data
        $user = User::create([
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'email' => $request->email,
            'password' => $request->password,
            'gender' => $request->gender,
            'date_of_birth' => $request->date_of_birth,
            'phone_number' => $request->phone_number,
            'location' => $request->location,
            'address' => $request->address,
            'is_employee' => $request->boolean('is_employee'),
            'profile_pic' => $path ?? null,
        ]);


        return response()->json([
            'status' => true,
            'message' => 'User registered successfully',
            'user' => $user,
            'token' => $user->createToken('Login Token')->plainTextToken
        ], 201);
    }


    public function show(int $id): JsonResponse
    {

        $user = User::find($id);
        return response()->json([
            'status' => true,
            'users' => $user
        ], 200);

    }


    public function destroy(string $id): JsonResponse
    {

        $user = User::find($id);

        $user->delete();
        return response()->json([
            'status' => true,
            'message' => 'User archived successfully'
        ], 200);
    }


    public function restore(string $id): JsonResponse
    {

        $user = User::withTrashed()->find($id);

        $user->restore();
        return response()->json([
            'status' => true,
            'message' => 'User restored successfully'
        ], 200);
    }


    public function login(Request $request)
    {


        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            $authUser = Auth::user()->load(['employees.branch', 'employees.counter']);
            $employee = $authUser->employees;
            $authUser->status = 'online';
            $authUser->save();

            return response()->json([
                'status' => true,
                'message' => 'Logged in successfully',
                'user' => $authUser,
                'branch' => $employee->branch ?? null,
                'counter' => $employee->counter ?? null,
                'token' => $authUser->createToken('Login Token')->plainTextToken,
            ], 201);
        }

        return response()->json([
            'status' => false,
            'message' => 'Email or Password does not match',
        ], 401);

    }


    public function logout()
    {
        $user = Auth::user();
        $user->tokens()->delete();
        $user->status = 'offline';
        $user->save();
        return response()->json([
            'status' => true,
            'message' => 'User logged out successfully',
        ], 200);

    }

    /**
     * Update the specified resource in storage.
     */


    public function resetPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $status = PasswordBroker::sendResetLink(
            $request->only('email')
        );

        if (!$status) {
            return response()->json([
                'status' => false,
                'message' => $status
            ]);
        }

        return response()->json([
            'status' => true,
            'message' => $status
        ]);
    }

    public function update(UpdateUserRequest $request, string $id)
    {

        $user = User::find($id);

        $user->update($request->validated());

        return response()->json([
            'status' => true,
            'message' => "User updated successfully",
            'user' => $user
        ], 200);

    }


    public function updatePassword(string $id, Request $request)
    {
        $user = User::find($id);

        if (!(Hash::check($request->current_password, $user->password))) {
            return response()->json([
                'status' => false,
                'message' => 'Incorrect Password'
            ], 400);
        }

        $validated = Validator::make($request->all(), [
            "new_password" => ['required', 'confirmed', Password::min(8)->letters()->mixedCase()->numbers()->symbols()->max(255)->uncompromised()],
        ]);

        if ($validated->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Invalid password',
                'error' => $validated->errors(),
            ], 400);
        }

        $user->password = $request->new_password;
        $user->save();
        return response()->json([
            'status' => true,
            'message' => 'Password updated successfully',
        ], 200);

    }

    // GET APIs


    public function getUserByQuery(Request $request)
    {
        try {
            $query = $request->search;

            if (!$query) {
                return response()->json([
                    'message' => 'Search term is required',
                    'status' => false
                ], 400);
            }

            $users = User::where(function ($q) use ($query) {
                $q->where('first_name', 'LIKE', "$query%")
                    ->orWhere('last_name', 'LIKE', "$query%")
                    ->orWhere('email', 'LIKE', "$query%");
            })->where('is_employee', false)->get(['id', 'first_name', 'last_name', 'email']);

            //            WHERE (first_name LIKE '$query%'
            //            OR last_name LIKE '$query%'
            //            OR email LIKE '$query%')
            //            AND is_employee = false


            if ($users->isEmpty()) {
                return response()->json([
                    'message' => 'No users found',
                    'status' => false
                ], 404);
            }

            return response()->json([
                'message' => 'Users found successfully',
                'status' => true,
                'users' => $users
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Server Error',
                'status' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
