<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use function Pest\Laravel\get;

class BranchController extends Controller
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
    public function create(Request $request)
    {
        try {
            $validated = Validator::make($request->all(), [
                'code' => 'string|max:25|unique:branches',
                'name' => 'string|max:100',
                'email' => 'string|email|unique:branches',
                'latitude' => 'required|numeric|between:-90,90',
                'longitude' => 'required|numeric|between:-180,180',
                'address' => 'required|string',
                'phone_number' => 'required|max:25',
                // For AM/PM format use h:i
                'opening_time' => 'required|date_format:H:i',
                'closing_time' => 'required|date_format:H:i',
                'all_time_active' => 'boolean',
            ]);

            if ($validated->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid field',
                    'error' => $validated->errors(),
                ]);
            }
            $validatedData = $validated->validated();

            $branch = Branch::create($validatedData);
            return response()->json([
                'status' => true,
                'message' => 'Branch created successfully',
                'branch' => $branch,
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to create branch due to server error',
                'error' => $e->getMessage(),
            ], 500);
        }

    }


    public function update(Request $request, string $id)
    {
        try {
            $validation = Validator::make($request->all(), [
                'name' => 'string|max:100',
                'latitude' => 'required|numeric|between:-90,90',
                'longitude' => 'required|numeric|between:-180,180',
                'address' => 'required|string',
                'phone_number' => 'required|max:25',
                // For AM/PM format use h:i
                'opening_time' => 'required|date_format:H:i',
                'closing_time' => 'required|date_format:H:i',
            ]);

            if ($validation->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid fields',
                    'error' => $validation->errors()
                ], 400);
            }

            $branch = Branch::find($id);

            if ($request->filled('name')) {
                $branch->name = $request->name;
            }

            if ($request->filled('latitude')) {
                $branch->latitude = $request->latitude;
            }

            if ($request->filled('longitude')) {
                $branch->longitude = $request->longitude;
            }

            if ($request->filled('address')) {
                $branch->address = $request->address;
            }
            if ($request->filled('phone_number')) {
                $branch->phone_number = $request->phone_number;
            }

            if ($request->filled('opening_time')) {
                $branch->opening_time = $request->opening_time;
            }

            if ($request->filled('closing_time')) {
                $branch->closing_time = $request->closing_time;
            }
            $branch->save();

            return response()->json([
                'status' => true,
                'message' => 'User updated successfully',
                'branch' => $branch,
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to update branch due to server error',
                'error' => $e->getMessage(),
            ], 500);
        }

    }

    public function updateActiveStatus(string $id, int $status)
    {
        try {
            if (!($status == 1 || $status == 0)) {
                return response()->json([
                    'status' => 'false',
                    'message' => 'Invalid field'
                ], 400);
            }

            $branch = Branch::find($id);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'No branch found'
                ], 404);
            }

            $branch->all_time_active = $status;
            $branch->save();

            return response()->json([
                'status' => true,
                'message' => 'Status updated successfully',
                'branch' => $branch
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to update status due to server error',
                'error' => $e->getMessage()
            ], 500);
        }

    }

    /**
     * Remove the specified resource from storage.
     */
    public function archive(Branch $branch, string $id)
    {
        try {
            $branch = Branch::find($id);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch not found'
                ], 404);
            }

            $branch->delete();
            return response()->json([
                'status' => false,
                'message' => "Branch Archived Successfully",
                'branch' => $branch
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to archive branch due to server error',
                'error' => $e->getMessage()
            ], 500);
        }

    }

    public function restore(string $id)
    {
        try {
            $branch = Branch::withTrashed()->find($id);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch not found',
                ], 404);
            }

            $branch->restore();
            return response()->json([
                'status' => true,
                'message' => 'Branch restored successfully',
                'branch' => $branch
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to restore branch due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function getBranches()
    {
        try {
            $branchList = Branch::get();

            if ($branchList->isEmpty()) {
                return response()->json([
                    'status' => false,
                    'message' => 'no branch exist'
                ], 404);
            }

            return response()->json([
                'status' => true,
                'branches' => $branchList
            ], 200);

        } catch(\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }

    public function getBranchById(int $id)
    {
        try {
            $branch = Branch::find($id);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'branch not found'
                ], 404);
            }
            return response()->json([
                'status' => true,
                'branches' => $branch
            ], 200);

        } catch(\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }
}
