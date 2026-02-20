<?php

namespace App\Http\Controllers;

use App\Http\Requests\ServiceStoreRequest;
use App\Http\Requests\ServiceUpdateRequest;
use App\Models\Branch;
use App\Models\BranchService;
use App\Models\Service;
use App\Models\Token;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ServiceController extends Controller
{

    public function index(): JsonResponse
    {
        $serviceList = Service::get();

        return response()->json([
            'status' => true,
            'services' => $serviceList
        ], 200);
    }


    public function store(ServiceStoreRequest $request): JsonResponse
    {
        $service = Service::create($request->validated());

        return response()->json([
            'status' => true,
            'message' => 'Service created successfully',
            'service' => $service
        ], 200);

    }


    public function show(int $id): JsonResponse
    {
        $service = Service::find($id);

        return response()->json([
            'status' => true,
            'service' => $service
        ], 200);
    }


    public function update(ServiceUpdateRequest $request, string $id): JsonResponse
    {
        $service = Service::find($id);

        $service->update($request->validated());

        return response()->json([
            'status' => true,
            'message' => 'Service updated successfully',
            'service' => $service
        ], 200);
    }


    public function destroy(string $id): JsonResponse
    {

        $service = Service::find($id);
        $service->delete();

        return response()->json([
            'status' => true,
            'message' => 'Service archived successfully',
            'service' => $service
        ], 200);

    }


    public function getArchivedServices()
    {
        $services = Service::onlyTrashed()->get();
        if (!$services) {
            return response()->json([
                'status' => false,
                'message' => 'Service not found'
            ], 404);
        }

        return response()->json([
            'status' => false,
            'services' => $services
        ], 200);
    }


    public function restore(string $id)
    {
        try {
            $service = Service::withTrashed()->find($id);

            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            $service->restore();
            return response()->json([
                'status' => true,
                'message' => 'Service restored successfully',
                'service' => $service
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to restore service due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    //GET APIs


    public function getBranchServices(string $branchId)
    {

        $branch = Branch::with('services')->find($branchId);

        $activeServices = $branch->services->filter(function ($service) {
            return is_null($service->pivot->deleted_at);
//                return $service->pivot->whereNull('deleted_at')->get();
        });

        return response()->json([
            'status' => true,
            'services' => $activeServices->values(), // reset keys
        ], 200);

    }


    public function getBranchArchivedServices(string $branchId)
    {
        $branch = Branch::with('services')->find($branchId);
        if (!$branchId) {
            return response()->json([
                'message' => 'Branch not found',
                'status' => false
            ], 404);
        }

        $activeServices = $branch->services->filter(function ($service) {
            return !is_null($service->pivot->deleted_at);
//                return $service->pivot->whereNotNull('deleted_at')->get();
        });

        return response()->json([
            'status' => true,
            'services' => $activeServices->values(), // reset keys
        ], 200);
    }


    public function servicesNotInBranch(string $branchId)
    {
        try {
            $branch = Branch::find($branchId);
            if (!$branch) {
                return response()->json([
                    'message' => 'Branch does not exist',
                    'status' => false
                ], 404);
            }

            $services = $branch->services->pluck('id');
            if (!$services) {
                return response()->json([
                    'message' => 'Branch offers no service',
                    'status' => false
                ], 404);
            }

            $servicesNotInBranch = Service::whereNotIn('id', $services)->get();
            return response()->json([
                'addService' => $servicesNotInBranch
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function getCitiesHavingService($serviceId)
    {
        $branches = Branch::whereHas('services', function ($q) use ($serviceId) {
            $q->where('branch_service.service_id', $serviceId)
                ->where('branch_service.status', 'active')
                ->whereNull('branch_service.deleted_at');
        })
            ->get();

        if (!$branches) {
            return response()->json([
                'message' => 'Branch does not exist',
                'status' => false
            ], 404);
        }

        return response()->json([
            'status' => true,
            'cities' => $branches->pluck('city')->unique()->values()
        ]);

    }


    public function getServicesNotBooked($userId)
    {
        $services = Service::with(['branches', 'counters'])->get();

        $tokens = Token::where('user_id', $userId)
            ->whereIn('status', ['inprogress', 'waiting'])
            ->get();

        $tokenServiceIds = collect($tokens)->pluck('service_id')->toArray();

        $remainingServices = $services->reject(function ($service) use ($tokenServiceIds) {
            return in_array($service->id, $tokenServiceIds);
        });

        return response()->json([
            'status' => true,
            'remaining_services' => $remainingServices->values()->toArray()
        ]);
    }


    public function serviceActiveInBranches(string $serviceId)
    {
        $service = Service::find($serviceId);
        if (!$service) {
            return response()->json([
                'status' => 'false',
                'message' => 'Service does not exist'
            ], 404);
        }

        $branches = BranchService::where('service_id', $serviceId)->count();

        return response()->json([
            'status' => 'true',
            'branches' => $branches
        ], 200);
    }

    public function getNewServiceCode(): JsonResponse
    {
        $lastService = Service::orderBy('id', 'desc')->first();

        if (!$lastService) {
            return response()->json([
                'status' => true,
                'code' => 'B-101'
            ], 200);
        }

        $string = $lastService->code;

        // Split the string into an array using the hyphen as a separator
        $parts = explode('-', $string);
        $newCode = $parts[1] + 1;

        return response()->json([
            'status' => true,
            'serviceCode' => 'Sr-' . $newCode
        ], 200);
    }

}
