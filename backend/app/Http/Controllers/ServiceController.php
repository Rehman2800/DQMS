<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\BranchService;
use App\Models\Service;
use App\Models\Token;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ServiceController extends Controller
{
    public function create(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'code' => 'required|string|unique:services|max:15',
                'name' => 'required|string|unique:services|max:100',
                'description' => 'required|string'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid fields',
                    'error' => $validator->errors(),
                ], 400);
            }

            $validatedData = $validator->validated();
            if ($validator->fails()) {
                return response()->json([
                    'status' => 'false',
                    'message' => 'invalid fields',
                ], 400);
            }

            $service = Service::create($validatedData);

            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service creation failed',
                ], 400);
            }

            return response()->json([
                'status' => true,
                'message' => 'Service created successfully',
                'service' => $service
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to create service due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function update(Request $request, string $id)
    {
        try {
            $validator = Validator::make($request->all(), [
                'code' => 'string|max:15',
                'name' => 'string|max:100',
                'description' => 'string'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => 'invalid fields',
                    'error' => $validator->errors()
                ], 400);
            }

            $service = Service::find($id);

            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found',
                ], 404);
            }

            if ($request->filled('code')) {
                $service->code = $request->code;
            }

            if ($request->filled('name')) {
                $service->name = $request->name;
            }

            if ($request->filled('description')) {
                $service->description = $request->description;
            }

            $service->save();

            return response()->json([
                'status' => true,
                'message' => 'Service updated successfully',
                'service' => $service
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to update service due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function archive(string $id)
    {
        try {
            $service = Service::find($id);
            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            $service->delete();
            return response()->json([
                'status' => true,
                'message' => 'Service archived successfully',
                'service' => $service
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to archive service due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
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
    public function getServices()
    {
        try {
            $serviceList = Service::get();

            if ($serviceList->isEmpty()) {
                return response()->json([
                    'status' => false,
                    'message' => 'no service exist'
                ], 404);
            }

            return response()->json([
                'status' => true,
                'services' => $serviceList
            ], 200);

        } catch (\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }

    public function getServiceById(int $id)
    {
        try {
            $service = Service::find($id);
            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            return response()->json([
                'status' => true,
                'service' => $service
            ], 200);

        } catch (\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }

    public function getBranchServices(string $branchId)
    {
        try {

            $branch = Branch::with('services')->find($branchId);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch does not exist',
                    'branch' => $branch
                ], 404);
            }

            $activeServices = $branch->services->filter(function ($service) {
                return is_null($service->pivot->deleted_at);
//                return $service->pivot->whereNull('deleted_at')->get();
            });

            return response()->json([
                'status' => true,
                'services' => $activeServices->values(), // reset keys
            ], 200);


        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }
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

    public function serviceActiveInBranches (string $serviceId) {
        $service = Service::find($serviceId);
        if (!$service) {
            return response()->json([
                'status' => 'false',
                'message' => 'Service does not exist'
            ], 404);
        }

        $branches = BranchService::where('service_id',$serviceId)->count();

        return response()->json([
            'status' => 'true',
            'branches' => $branches
        ], 200);
    }

}
