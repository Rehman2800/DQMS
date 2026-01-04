<?php

namespace App\Http\Controllers;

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
    public function index()
    {
        //
    }

    /**
     * Register a new user
     */

    public function create(Request $request)
    {

        try {
            // 1. Create the validator with data and rules
            $validator = Validator::make($request->all(), [
                'first_name' => 'required|string|max:30',
                'last_name' => 'required|string|max:30',
                'email' => 'required|email|unique:users,email|max:50',
                'password' => ['required', 'confirmed', Password::min(8)->letters()->mixedCase()->numbers()->symbols()->max(255)->uncompromised()],
                'gender' => 'required|in:male,female,prefer_not_to_say',
                'date_of_birth' => 'required|date',
                'phone_number' => 'required|phone:INTERNATIONAL|max:25',
                'location' => 'required|string|max:100',
                'address' => 'required|string',
                'profile_pic' => 'image|mimes:png,jpg,jpeg,jfif|max:2048',
            ]);


            //             2. Check for validation failures
            if ($validator->fails()) {
                $errors = [];

                foreach ($validator->errors()->messages() as $field => $messages) {
                    $errors[$field] = $messages[0];
                }

                return response()->json([
                    'errors' => $errors,
                ], 422);
            }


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
                'profile_pic' => $path ?? null,
            ]);

            return response()->json([
                'status' => true,
                'message' => 'User registered successfully',
                'user' => $user,
                'token' => $user->createToken('Login Token')->plainTextToken
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to create user due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function login(Request $request)
    {
        try {
            $validate = Validator::make($request->all(), [
                'email' => 'required|email',
                'password' => 'required'
            ]);

            if ($validate->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid credentials format',
                    'errors' => $validate->errors(),
                ], 422);
            }

            if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
                $authUser = Auth::user()->load(['employees.branch','employees.counter']);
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
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to login user due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function logout()
    {
        try {
            $user = Auth::user();
            $user->tokens()->delete();
             $user->status = 'offline';
                $user->save();
            return response()->json([
                'status' => true,
                'message' => 'User logged out successfully',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to logout user, please try again later',
                'error' => $e->getMessage()
            ], 500);
        }
    }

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

    public function update(Request $request, string $id)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'User does not exist',
                ], 404);
            }

            $validator = Validator::make($request->all(), [
                'first_name' => 'string|max:30',
                'last_name' => 'string|max:30',
                'phone_number' => 'phone:INTERNATIONAL|max:25',
                'location' => 'string|max:100',
                'address' => 'string',
                'profile_pic' => 'image|mimes:png,jpg,jpeg,jfif|max:2048'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid credentials',
                    'error' => $validator->errors(),
                ], 400);
            }

            if ($request->filled('first_name')) {
                $user->first_name = $request->first_name;
            }

            if ($request->filled('last_name')) {
                $user->last_name = $request->last_name;
            }

            if ($request->filled('phone_number')) {
                $user->phone_number = $request->phone_number;
            }

            if ($request->filled('location')) {
                $user->location = $request->location;
            }

            if ($request->filled('address')) {
                $user->address = $request->address;
            }

            if ($request->file('profile_pic')) {
                if ($user->profile_pic) {
                    Storage::disk('public')->delete($user->profile_pic);
                }
                $image = $request->file('profile_pic');
                $filename = time() . '_' . $image->getClientOriginalName();
                $path = $image->storeAs('images', $filename, 'public');
                $user->profile_pic = $path;
            }

            $user->save();
            return response()->json([
                'status' => true,
                'message' => "User updated successfully",
                'user' => $user
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to update user due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function archive(string $id)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'No user found',
                ], 404);
            }

            $user->delete();
            return response()->json([
                'status' => true,
                'message' => 'User archived successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to archive user due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function restore(string $id)
    {
        try {
            $user = User::withTrashed()->find($id);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'No user found',
                ], 404);
            }

            $user->restore();
            return response()->json([
                'status' => true,
                'message' => 'User restored successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to restore user due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function updatePassword(string $id, Request $request)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'No user found',
                ], 404);
            }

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
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to update user password due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // GET APIs

    public function getUsers()
    {
        try {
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
        } catch (\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }

    public function getUserById(int $id)
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'User not found'
                ], 404);
            }
            return response()->json([
                'status' => true,
                'users' => $user
            ], 200);
        } catch (\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }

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
