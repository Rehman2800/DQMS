<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Counter;
use App\Models\CounterService;
use App\Models\Employee;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Js;

class CounterController extends Controller
{

    public function store(Request $request): JsonResponse
    {
        $branch_id = $request->branchId;
        $last_counter = Counter::where('branch_id', $branch_id)->max('number');
        $new_counter_number = ($last_counter ?? 0) + 1;

        $counter = Counter::create([
            'number' => $new_counter_number,
            'status' => 'inactive',
            // If location is missing, it will default to null
            'location' => $request->location,
            'branch_id' => $branch_id,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Counter created successfully',
            'counter' => $counter
        ], 200);

    }

    public function show(int $id): JsonResponse
    {
        $counter = Counter::with('employees.user')->find($id);

        return response()->json([
            'status' => true,
            'counter' => $counter
        ], 200);
    }

    public function update(string $counterId, Request $request): JsonResponse
    {
        $counter = Counter::find($counterId);
        if ($request->location) {
            $counter->location = $request->location;
            $counter->save();

            return response()->json([
                'message' => 'Location updated successfully',
                'status' => true
            ]);
        }


        if ($request->status === 'active') {

            $agent_exist = Employee::where('counter_id', $counterId)->where('role', 'service_agent')->exists();
            if (!$agent_exist) {
                return response()->json([
                    'message' => 'Please assign agent',
                    'status' => false
                ], 400);
            }

//            $service_exists = CounterService::where('counter_id', $counterId)->exists();
//            if (!$service_exists) {
//                return response()->json([
//                    'message' => 'Please assign service to counter',
//                    'status' => false
//                ], 400);
//            }

            $counter->status = 'active';
            $counter->save();

        } else if ($request->status === 'inactive') {
            $counter->status = 'inactive';
            $counter->save();
        }

        return response()->json([
            'status' => true,
            'message' => 'Status updated successfully'
        ], 200);
    }


    public function destroy(string $id): JsonResponse
    {

        $counter = Counter::find($id);


        $counter->delete();
        return response()->json([
            'status' => true,
            'message' => 'Counter archived successfully',
            'counter' => $counter
        ], 200);

    }


    public function restore(string $id): JsonResponse
    {
        $counter = Counter::withTrashed()->find($id);

        $counter->restore();

        return response()->json([
            'status' => true,
            'message' => 'Counter restored successfully',
            'counter' => $counter
        ], 200);
    }


    public function getBranchCounters(int $branchId): JsonResponse
    {
        $counterList = Counter::with(['services', 'employees.user'])->where('branch_id', $branchId)->get();

        return response()->json([
            'status' => true,
            'counter' => $counterList,

        ], 200);

    }


    public function getFreeBranchCounters(int $branchId): JsonResponse
    {

        $counterList = Counter::with('services')->where('branch_id', $branchId)
            ->whereDoesntHave('employees', function ($query) {
                $query->where('role', 'service_agent');
            })->get();


        return response()->json([
            'status' => true,
            'counter' => $counterList,

        ], 200);

    }


    public function getCounterServices($counterId): JsonResponse
    {
        $counter = Counter::with('services')->find($counterId);

        if (!$counter) {
            return response()->json([
                'status' => false,
                'message' => 'Counter not found'
            ], 404);
        }
        return response()->json([
            'counter' => $counter,
            'status' => true
        ], 200);
    }

    public function getServicesNotInCounter($branchId, $counterId): JsonResponse
    {
        try {
            $branch = Branch::with('services')->find($branchId);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch does not exist',
                ], 404);
            }

            $activeServices = $branch->services->filter(function ($service) {
                return is_null($service->pivot->deleted_at);
            });

            if (!$activeServices) {
                return response()->json([
                    'services' => $activeServices,
                    'message' => 'No active service in branch',
                ], 404);
            }

            $counter = Counter::with('services')->find($counterId);
            if (!$counter) {
                return response()->json([
                    'status' => false,
                    'message' => 'Counter not found'
                ], 404);
            }

            $services = $counter->services->pluck('id');

            $missingServices = $activeServices->filter(function ($service) use ($services) {
                return !$services->contains($service->id);
            });

            return response()->json([
                'services' => $missingServices->values(), //re-index array
                'status' => true
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function addService(string $counterId, string $serviceId)
    {
        try {
            $counter = Counter::with('services')->find($counterId);
            if (!$counter) {
                return response()->json([
                    'message' => 'Counter not found',
                    'status' => false,
                ], 404);
            }

            $service = Service::with('branches')->find($serviceId);
            if (!$service) {
                return response()->json([
                    'message' => 'Service not found',
                    'status' => false,
                ], 404);
            }

            $serviceExists = $counter->services()->where('service_id', $serviceId)->exists();
            if ($serviceExists) {
                return response()->json([
                    'message' => "Service already exists",
                    'status' => false
                ], 409);
            }

            $data = $counter->services()->attach($serviceId);
            return response()->json([
                'status' => true,
                'message' => 'Service added successfully',
                'data' => $data
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function getAvailableCountersForBooking($branchId, $serviceId)
    {
        $branch = Branch::find($branchId);
        if (!$branch) {
            return response()->json([
                'message' => 'Branch does not exist',
                'status' => false
            ], 404);
        }

        $counters = Counter::where('branch_id', $branchId)->where('status', 'active')->whereHas('services', function ($q) use ($serviceId) {
            $q->where('service_status', 'active')->where('service_id', $serviceId);
        })->get();

        return response()->json([
            'counters' => $counters
        ]);
    }

    public function archiveService(string $serviceId, string $counterId)
    {
        $counter = Counter::find($counterId);
        if (!$counter) {
            return response()->json([
                'message' => 'Counter not found',
                'status' => false,
            ], 404);
        }

        $counter_service = $counter->services();
    }


    // Updates Service Status in Counter
    public function changeStatus($counterId, $serviceId, Request $request)
    {
        $counter = Counter::with('services')->find($counterId);
        if (!$counter) {
            return response()->json([
                'message' => 'Counter not found',
                'status' => false,
            ], 404);
        }

        if (!in_array($request->status, ['active', 'inactive'])) {
            return response()->json([
                'status' => false,
                'message' => 'Invalid status field',
            ], 403);
        }

        $counter->services()->updateExistingPivot($serviceId, [
            'service_status' => $request->status
        ]);


        return response()->json([
            'status' => true,
            'message' => 'Status updated successfully',
        ], 200);
    }

    public function getNewCounterNumber(string $branchId)
    {
        $branch = Branch::find($branchId);
        if (!$branch) {
            return response()->json([
                'message' => 'Branch does not exist',
                'status' => false
            ], 404);
        }

        $maxNumber = Counter::where('branch_id', $branchId)->max('number');

        if (!$maxNumber) {
            return response()->json([
                'counter_no' => 1,
                'branch' => $branch,
                'status' => true
            ], 200);
        } else {
            return response()->json([
                'counter_no' => $maxNumber + 1,
                'branch' => $branch,
                'status' => true
            ], 200);
        }
    }

//    public function changeCounter () {
//
//    }


}


