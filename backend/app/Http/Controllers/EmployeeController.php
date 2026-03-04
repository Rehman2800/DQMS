<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Counter;
use App\Models\Employee;
use App\Models\User;
use App\Notifications\WebPushNotification;
use Beste\Json;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;


class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $employees = Employee::with(['user', 'branch'])->whereNot('role', 'admin')->get();

        return response()->json([
            'status' => true,
            'employees' => $employees
        ], 200);
    }


    public function store(Request $request): JsonResponse
    {
        $id = $request->userId;
        $user = User::findOrFail($id);

        try {
            $employee = DB::transaction(function () use ($user, $id, $request) {

                $user->update(['is_employee' => true]);

                Employee::create([
                    'role' => $request->role,
                    'user_id' => $id,
                    'branch_id' => $branchId ?? null
                ]);
            });

            return response()->json([
                'status' => true,
                'message' => 'Employee created successfully',
                'Employee' => $employee
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to create manager: ' . $e->getMessage()
            ], 500);
        }
    }


    public function show(string $id): JsonResponse
    {
        $employee = Employee::with(['user', 'branch'])->find($id);

        if (!$employee) {
            return response()->json([
                'message' => 'Employee not found',
                'status' => false
            ], 404);
        }

        return response()->json([
            'status' => true,
            'employee' => $employee
        ]);
    }


    public function destroy(string $id): JsonResponse
    {

        $employee = Employee::find($id);

        $employee->delete();
        return response()->json([
            'status' => true,
            'message' => 'Employee archived successfully'
        ], 200);


    }


    public function getArchivedEmployees()
    {
        $managers = Employee::with('user')->onlyTrashed()->get();
        if (!$managers) {
            return response()->json([
                'status' => false,
                'message' => 'No manager found'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'managers' => $managers
        ], 200);
    }


    public function restore(string $id)
    {

        $employee = Employee::with('user')->withTrashed()->find($id);


        if ($employee->role === 'manager') {
            $existingManager = Employee::where('role', 'manager')->where('branch_id', $employee->branch_id)->first();

            if ($existingManager) {
                return response()->json([
                    'status' => false,
                    'message' => "Failed to restore {$employee->user->first_name} {$employee->user->last_name} because the branch assigned to him already has a manager.",
                ], 401);
            }
        }

        // $user = User::find($employee->user_id);
        // $user->is_employee = true;
        // $user->save();

        $employee->restore();
        return response()->json([
            'status' => true,
            'message' => 'Employee restored successfully'
        ], 200);

    }

    public function getManagers()
    {
        $managers = Employee::where('role', 'manager')->with(['user', 'branch'])->get();

        if (!$managers) {
            return response()->json([
                'message' => 'No manager exist',
                'status' => false
            ], 404);
        }

        return response()->json([
            'status' => true,
            'managers' => $managers
        ], 200);
    }

    public function getAgents()
    {
        $agents = Employee::with(['user', 'branch'])->where('role', 'service_agent')->get();
        return response()->json([
            'status' => true,
            'agents' => $agents,
        ], 200);
    }


    public function getBranchAgents(string $branchId)
    {

        $agents = Employee::where('role', 'service_agent')->where('branch_id', $branchId)->with(['user', 'branch', 'counter'])->get();

        if (!$agents) {
            return response()->json([
                'message' => 'No service agent exists',
                'status' => false
            ], 404);
        }

        return response()->json([
            'status' => true,
            'agents' => $agents
        ], 200);
    }


    public function assignBranch(string $id, string $branchId): JsonResponse
    {
        $employee = Employee::find($id);
        $branch = Branch::find($branchId);

        $employee->branch_id = $branchId;
        

        if ($employee->role === 'service_agent' && $employee->counter_id) {

                $counter = Counter::findOrFail($employee->counter_id);

                if ($counter) {
                $counter->status = 'inactive';
                $counter->save();

                $employee->counter_id = null;
                $employee->save();
                }
                
            }

            $employee->save();

        return response()->json([
            'message' => 'Branch Assigned successfully',
            'status' => true
        ]);

    }

    public function removeBranch(string $id): JsonResponse
    {

        $employee = Employee::findOrFail($id);
        $branch = Branch::findOrFail($employee->branch_id);

        $result = DB::transaction(function () use ($employee, $branch) {
            $employee->branch_id = null;


            if ($employee->role === 'manager') {
                $branch->status = 'inactive';
                $branch->save();
            }

            if ($employee->role === 'service_agent') {

                $counter = Counter::findOrFail($employee->counter_id);
                $counter->status = 'inactive';
                $counter->save();

                $employee->counter_id = null;
                $employee->save();
            }

            $employee->save();
        });


        return response()->json([
            'status' => true,
            'message' => "Branch removed successfully"
        ]);
    }


    public function assignCounter(string $id, string $branchId, string $counterId): JsonResponse
    {
        $agent = Employee::find($id);
        $counter = Counter::find($agent->counter_id);

        DB::transaction(function () use ($agent, $counter, $counterId) {
            if ($counter) {
                $counter->status = 'inactive';
                $counter->save();
            }


            $agent->counter_id = $counterId;
            $agent->save();
        });


        return response()->json([
            'message' => 'Counter Assigned successfully',
            'status' => true
        ]);
    }


    public function removeCounter(string $id): JsonResponse
    {
        return DB::transaction(function () use ($id) {

            $agent = Employee::find($id);
            $counterId = $agent->counter_id;

            $agent->counter_id = null;
            $agent->save();

            $counter = Counter::find($counterId);

            $counter->status = 'inactive';
            $counter->save();


            return response()->json([
                'message' => 'Counter Removed successfully',
                'status' => true
            ]);
        });
    }

    /**
     * Remove the specified resource from storage.
     */


    public function getArchivedAgents(string $branchId): JsonResponse
    {
        $employee = Employee::onlyTrashed()->with('user')->where('branch_id', $branchId)->where('role', 'service_agent')->get();

        return response()->json([
            'agents' => $employee,
            'status' => true
        ], 200);
    }


//    public function alertEmployee($id):JsonResponse
//    {
//        $user = User::find($id);
//
//        $user->notify(new WebPushNotification(
//            $user->first_name,
//            "New Task Assigned!",
//        ));
//    }
}
