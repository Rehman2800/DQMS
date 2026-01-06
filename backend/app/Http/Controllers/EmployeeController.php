<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Counter;
use App\Models\Employee;
use App\Models\User;
use App\Notifications\WebPushNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

class EmployeeController extends Controller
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
    public function createManager(string $id, string $branchId)
    {
        try {

            $user = User::find($id);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => "User not found",
                    'user' => $user
                ], 404);
            }

            $branch = Branch::find($branchId);
            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => "Branch not found",
                    'user' => $user
                ], 404);
            }

            $existingEmployee = Employee::where('user_id', $id)->first();

            if ($existingEmployee) {
                if ($existingEmployee->role === 'manager') {
                    return response()->json([
                        'message' => 'Employee is already manager',
                        'status' => false
                    ]);
                }

                if ($existingEmployee->role === 'service_agent') {
                    return response()->json([
                        'message' => 'Employee is service agent',
                        'status' => false
                    ]);
                }
            }

            $user->is_employee = true;
            $user->save();

            $employee = Employee::create([
                'role' => 'manager',
                'user_id' => $id,
                'branch_id' => $branchId
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Manager created successfully',
                'manager' => $employee
            ], 200);

        } catch (\Exception $e) {
//            \Log::error('Create Manager Error: '.$e->getMessage()); creates log file
            return response()->json([
                'status' => false,
                'message' => 'Failed to create manager due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function changeBranch(string $id, string $branchId)
    {
        try {
            $manager = Employee::where('user_id', $id)->first();
            if (!$manager) {
                return response()->json([
                    'message' => 'Manager does not exist',
                    'status' => false
                ]);
            }

            $branchManagerExist = Employee::where('branch_id', $branchId)->first();
            if ($branchManagerExist) {
                return response()->json([
                    'message' => 'Manager exist for this branch',
                    'status' => false
                ]);
            }

            $manager->branch_id = $branchId;
            $manager->save();

            return response()->json([
                'message' => 'Branch changed successfully',
                'status' => true
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error: Cannot change branch at the moment',
                'error' => $e->getMessage(),
            ]);
        }
    }

    public function createAgent(Request $request, string $id, string $branchId)
    {
        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => "User not found"
                ], 404);
            }

            $existingEmployee = Employee::where('user_id', $id)->first();
            if ($existingEmployee) {
                if ($existingEmployee->role === 'manager') {
                    return response()->json([
                        'message' => 'Employee is the manager of branch',
                        'status' => false
                    ], 402);
                }

                if ($existingEmployee->role === 'service_agent') {
                    return response()->json([
                        'message' => 'Employee is already service agent',
                        'status' => false
                    ]);
                }
            }

            // Create employee entry
            $user->is_employee = true;
            $user->save();

            $employee = Employee::create([
                'role' => 'service_agent',
                'user_id' => $id,
                'branch_id' => $branchId,
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Service Agent created successfully',
                'agent' => $employee
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to create agent due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function archive(string $id)
    {
        try {
            $employee = Employee::find($id);
            if (!$employee) {
                return response()->json([
                    'status' => false,
                    'message' => 'No employee found',
                ], 404);
            }

            // $user = User::find($employee->user_id);
            // $user->is_employee = false;
            // $user->save();

            $employee->delete();
            return response()->json([
                'status' => true,
                'message' => 'Employee archived successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to archive employee due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function getArchivedEmployees() {
        $managers = Employee::with('user')->onlyTrashed()->get();
        if (!$managers) {
            return response()->json([
                'status' => false,
                'message' => 'No manager found'
            ],404);
        }

        return response()->json([
            'status' => true,
            'managers' => $managers
        ],200);
    }

    public function restore(string $id)
    {
        try {
            $employee = Employee::with('user')->withTrashed()->find($id);
            if (!$employee) {
                return response()->json([
                    'status' => false,
                    'message' => 'No employee found',
                ], 404);
            }

            if ($employee->role === 'manager') {
                $existingManager = Employee::where('role', 'manager')->where('branch_id', $employee->branch_id)->first();

            if ($existingManager) {
    return response()->json([
        'status'  => false,
        'message' => "Failed to restore ". $employee->user->first_name . " " . $employee->user->last_name . " because the branch assigned to him already has a manager.",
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

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to restore employee due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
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

    public function getAgents(string $branchId)
    {
        $branch = Branch::find($branchId);
        if (!$branch) {
            return response()->json([
                'message' => 'Branch does not exist',
                'status' => false
            ]);
        }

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


    public function changeStatus(Request $request, string $id)
    {
        try {

            $employee = Employee::find($id);
            if (!$employee) {
                return response()->json([
                    'message' => 'Employee does not exist',
                    'status' => true
                ]);
            }

            if (strtolower($request->status) === 'active') {
                $employee->status = strtolower($request->status);
                $employee->save();

                return response()->json([
                    'message' => 'Employee activated successfully',
                    'status' => true
                ]);
            } else if (strtolower($request->status) === 'inactive') {
                $employee->status = strtolower($request->status);
                $employee->save();

                return response()->json([
                    'message' => 'Employee inactivated successfully',
                    'status' => true
                ]);
            } else {
                return response()->json([
                    'message' => 'Invalid status field',
                    'status' => false
                ]);
            }
        } catch (\Exception $e) {
            return response()->json([
                'message' => "Server Error",
                'error' => $e->getMessage(),
                'status' => false
            ]);
        }
    }

    public function getEmployeeById(string $id)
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


    public function assignBranch(string $id, string $branchId)
    {
        try {
            $manager = Employee::find($id);
            $branch = Branch::find($branchId);

            if (!$manager) {
                return response()->json([
                    'message' => 'manager not found',
                    'status' => false
                ], 404);
            }

            if (!$branch) {
                return response()->json([
                    'message' => 'Branch not found',
                    'status' => false
                ], 404);
            }

            $manager->branch_id = $branchId;
            $manager->save();

            return response()->json([
                'message' => 'Branch Assigned successfully',
                'status' => true
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Server Error',
                'error' => $e->getMessage(),
                'status' => false
            ]);
        }
    }

    public function assignCounter(string $id, string $branchId, string $counterId)
    {
        try {
            $agent = Employee::find($id);
            $branch = Branch::find($branchId);
            $counter = Counter::find($counterId);
//            return response()->json([
//                'branchID' => $branchId,
//                'agent' => $agent
//            ]);
            if (!$agent) {
                return response()->json([
                    'message' => 'Agent not found',
                    'status' => false
                ], 404);
            }

            if ((int)$agent->branch_id !== (int)$branchId) {
                return response()->json([
                    'message' => 'Cannot assign counter of different branch',
                    'status' => false
                ], 401);
            }
//            dd($agent->branch_id, $branchId, (int)$agent->branch_id, (int)$branchId);

            if (!$branch) {
                return response()->json([
                    'message' => 'Branch not found',
                    'status' => false
                ], 404);
            }

            if (!$counter) {
                return response()->json([
                    'message' => 'Counter not found',
                    'status' => false
                ], 404);
            }

            $agent->counter_id = $counterId;
            $agent->save();

            return response()->json([
                'message' => 'Counter Assigned successfully',
                'status' => true
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Server Error',
                'error' => $e->getMessage(),
                'status' => false
            ]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function getArchivedAgents(string $branchId)
    {
        $employee = Employee::onlyTrashed()->with('user')->where('branch_id',$branchId)->where('role', 'service_agent')->get();
        if (!$employee) {
            return response()->json([
                'status' => false,
                'message' => 'No employee archived'
            ], 404);
        }

        return response()->json([
            'agents' => $employee,
            'status' => true
        ], 200);
    }

    public function getEmployees() {
        $employees = Employee::with(['user','branch'])->whereNot('role', 'admin')->get();

        if (!$employees) {
            return response()->json([
                'status' => false,
                'message' => 'No employee exists'
            ],404);
        }

        return response()->json([
            'status' => true,
            'employees' => $employees
        ],200);
    }

    public function alertEmployee($id)
    {
        $user = User::find($id);

        // This triggers the logic we wrote in the Notification class
        $user->notify(new WebPushNotification(
            $user->first_name,
            "New Task Assigned!",
            "Check your dashboard for details."
        ));
    }
}
