<?php

namespace App\Utils;

use App\Models\Branch;
use App\Models\BranchService;
use App\Models\Counter;
use App\Models\CounterService;
use App\Models\Employee;
use App\Models\Service;
use App\Models\Token;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;

;

class Dashboard
{
    public function admin()
    {
        // ******************************** Branch stats ****************************************************
        $totalBranch = Branch::count();
        $activeBranch = Branch::where('status', 'active')->count();
        $inactiveBranch = Branch::where('status', 'inactive')->count();

        $branch = [
            'total' => $totalBranch,
            'active' => $activeBranch,
            'inactive' => $inactiveBranch,
        ];

        // ******************************** Employee stats ***************************************************
        $totalEmployees = Employee::count();
        $activeEmployees = Employee::whereHas('user', function ($q) {
            $q->where('status', 'online');
        })->count();
        $inactiveEmployees = Employee::whereHas('user', function ($q) {
            $q->where('status', 'offline');
        })->count();

        $employees = [
            'total' => $totalEmployees,
            'active' => $activeEmployees,
            'inactive' => $inactiveEmployees
        ];
        // ******************************** Manager stats ***************************************************
        $totalManagers = Employee::withTrashed()->where('role', 'manager')->count();
        $activeManagers = Employee::where('role', 'manager')->count();
        $inactiveManagers = Employee::onlyTrashed()->where('role', 'manager')->count();

        $managers = [
            'total' => $totalManagers,
            'active' => $activeManagers,
            'inactive' => $inactiveManagers
        ];

        // ******************************** Agent stats ***************************************************
        $totalAgents = Employee::withTrashed()->where('role', 'service_agent')->count();
        $activeAgents = Employee::where('role', 'service_agent')->count();
        $inactiveAgents = Employee::onlyTrashed()->where('role', 'service_agent')->count();

        $agents = [
            'total' => $totalAgents,
            'active' => $activeAgents,
            'inactive' => $inactiveAgents
        ];

        $adminData = [
            'branch' => $branch,
            'employee' => $employees,
            'manager' => $managers,
            'agent' => $agents,
        ];


        return response()->json([
            'status' => true,
            'adminData' => $adminData
        ], 200);
    }

    public function manager()
    {
        $user = Auth::user()->load('employees');

        // ******************************** Counter stats ****************************************************
        $totalCounter = Counter::where('branch_id', $user->employees->branch_id)->count();
        $activeCounter = Counter::where('branch_id', $user->employees->branch_id)->where('status', 'active')->count();
        $inactiveCounter = Counter::where('branch_id', $user->employees->branch_id)->where('status', 'inactive')->count();

        $counter = [
            'total' => $totalCounter,
            'active' => $activeCounter,
            'inactive' => $inactiveCounter,
        ];


        // ******************************** Agent stats ***************************************************


        $totalAgents = Employee::withTrashed()->where('role', 'service_agent')->where('branch_id', $user->employees->branch_id)->count();
        $activeAgents = Employee::where('role', 'service_agent')->where('branch_id', $user->employees->branch_id)->count();
        $inactiveAgents = Employee::onlyTrashed()->where('role', 'service_agent')->where('branch_id', $user->employees->branch_id)->count();

        $agents = [
            'total' => $totalAgents,
            'active' => $activeAgents,
            'inactive' => $inactiveAgents
        ];

        // ******************************** Service stats ****************************************************
        $totalService = BranchService::where('branch_id', $user->employees->branch_id)->count();
        $activeService = BranchService::where('branch_id', $user->employees->branch_id)->where('status', 'active')->count();
        $inactiveService = BranchService::where('branch_id', $user->employees->branch_id)->where('status', 'inactive')->count();

        $service = [
            'total' => $totalService,
            'active' => $activeService,
            'inactive' => $inactiveService,
        ];

        // ******************************** Token stats ****************************************************
        $todayToken = Token::where('branch_id', $user->employees->branch_id)
            ->whereDate('created_at', Carbon::today())
            ->count();
        $completedToken = Token::where('branch_id', $user->employees->branch_id)->whereDate('created_at', Carbon::today())->where('status', 'completed')->count();
        $pendingToken = Token::where('branch_id', $user->employees->branch_id)->whereDate('created_at', Carbon::today())->where('status', 'waiting')->count();

        $token = [
            'total' => $todayToken,
            'completed' => $completedToken,
            'pending' => $pendingToken,
        ];

        $managerData = [
            'counter' => $counter,
            'agent' => $agents,
            'service' => $service,
            'token' => $token,
        ];

        return response()->json([
            'status' => true,
            'managerData' => $managerData
        ], 200);
    }

    public function agent()
    {

        $user = Auth::user()->load('employees');

        // ******************************** Token stats ****************************************************
        $todayToken = Token::where('branch_id', $user->employees->branch_id)->where('counter_id', $user->employees->counter_id)
            ->whereDate('created_at', Carbon::today())
            ->count();
        $completedToken = Token::where('branch_id', $user->employees->branch_id)->where('counter_id', $user->employees->counter_id)->whereDate('created_at', Carbon::today())->where('status', 'completed')->count();
        $pendingToken = Token::where('branch_id', $user->employees->branch_id)->where('counter_id', $user->employees->counter_id)->whereDate('created_at', Carbon::today())->where('status', 'waiting')->count();
        $noshowToken = Token::where('branch_id', $user->employees->branch_id)->where('counter_id', $user->employees->counter_id)->whereDate('created_at', Carbon::today())->where('status', 'noshow')->count();

        $token = [
            'total' => $todayToken,
            'completed' => $completedToken,
            'pending' => $pendingToken,
            'noshow' => $noshowToken,
        ];


        // ******************************** Counter-Service stats ****************************************************
        $counter = Counter::find($user->employees->counter_id);
        $services = $counter->services()->get();


        $services = [
            'services' => $services,
            'totalServices' => count($services)
        ];

        $agentData = [
            'service' => $services,
            'token' => $token,
        ];

        return response()->json([
            'status' => true,
            'agentData' => $agentData
        ], 200);
    }


    //********************** */ Getting Token data of services in counter ************************

    public function getTokenData()
    {
        $user = Auth::user()->load('employees');
        $counterId = $user->employees->counter_id;
        $today = Carbon::today();

        $counter = Counter::find($counterId);
        $services = $counter->services()->get();

        $serviceStats = []; // This will now stay a flat list/array

        foreach ($services as $service) {
            $total = Token::where('counter_id', $counterId)
                ->where('service_id', $service->id)
                ->whereDate('created_at', $today)
                ->count();

            $entertained = Token::where('counter_id', $counterId)
                ->where('service_id', $service->id)
                ->whereNot('status', 'waiting')
                ->whereDate('created_at', $today)
                ->count();


            $serviceStats[] = [
                'name' => $service->name,
                'total' => $total,
                'entertained' => $entertained,
            ];
        }

        return response()->json(['services' => $serviceStats]);
    }

    public function chartData()
    {
        $user = Auth::user()->load('employees');
        $counterId = $user->employees->counter_id;
        $hourlyCounts = [];

        for ($i = 8; $i < 18; $i++) {
            $count = Token::where('counter_id', $counterId)->whereDate('created_at', Carbon::today())
                ->whereRaw('HOUR(created_at) = ?', [$i])
                ->count();

            $hourlyCounts[] = $count;
        }

        return response()->json([
            'data' => $hourlyCounts
        ]);
    }

}
