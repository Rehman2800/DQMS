<?php

namespace App\Http\Controllers;

use App\Http\Requests\BranchStoreRequest;
use App\Http\Requests\BranchUpdateRequest;
use App\Models\Branch;
use App\Models\Counter;
use App\Models\Employee;
use App\Models\Service;
use http\Env\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;
use function Pest\Laravel\get;

class BranchController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $branchList = Branch::with(['employees.user', 'counters'])->get();

        return response()->json([
            'status' => true,
            'branches' => $branchList
        ], 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function store(BranchStoreRequest $request)
    {
        $branch = Branch::create($request->validated());

        return response()->json([
            'status' => true,
            'message' => 'Branch created successfully',
            'branch' => $branch,
        ], 200);
    }

    public function show(string $id)
    {
        $branch = Branch::with('employees.user')->find($id);

        return response()->json([
            'status' => true,
            'branch' => $branch
        ], 200);
    }

    public function update(BranchUpdateRequest $request, string $id): JsonResponse
    {

        $branch = Branch::find($id);
        $branch->update($request->validated());

        return response()->json([
            'status' => true,
            'message' => 'Branch updated successfully',
            'branch' => $branch,
        ], 200);

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Branch $branch, string $id)
    {

        $branch = Branch::find($id);

        $branch->delete();
        return response()->json([
            'status' => true,
            'message' => "Branch Archived Successfully",
            'branch' => $branch
        ], 200);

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

    public function updateStatus(Request $request, string $id)
    {

        $branch = Branch::find($id);
        if (!$branch) {
            return response()->json([
                'status' => false,
                'message' => 'Branch not found'
            ], 404);
        }

        if ($request->status === 'active') {

            $manager_check = Employee::where('branch_id', $id)->where('role', 'manager')->exists();

            if (!$manager_check) {
                return response()->json([
                    'message' => 'Please assign manager to branch',
                    'status' => false
                ], 400);
            }


            $branch->status = $request->status;
            $branch->save();

            return response()->json([
                'status' => true,
                'message' => 'Branch Activated'
            ], 200);

        } else if ($request->status === 'inactive') {
            $branch->status = $request->status;
            $branch->save();

            return response()->json([
                'status' => true,
                'message' => 'Branch Inactivated',
                'data' => $request->status
            ], 200);
        }

        return response()->json([
            'message' => 'Bad Request',
            'status' => false
        ], 400);
    }


    public function getArchivedBranches()
    {
        $branches = Branch::onlyTrashed()->get();

        if (!$branches) {
            return response()->json([
                'status' => false,
                'message' => 'No archived branch'
            ], 404);
        }

        return response()->json([
            'status' => false,
            'branches' => $branches
        ], 200);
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


    public function getBranchesWithoutManagers()
    {


        $branches = Branch::get();
        $managers = Employee::where('role', 'manager')->get();

        $branchesWithoutManager = [];

        foreach ($branches as $branch) {
            $hasManager = false;

            foreach ($managers as $manager) {
                if ($manager->branch_id === $branch->id) {
                    $hasManager = true;
                    break;
                }
            }

            if (!$hasManager) {
                $branchesWithoutManager[] = ($branch);
            }
        }

        return response()->json([
            'branches' => $branchesWithoutManager
        ], 200);

    }

    public function addService(string $branchId, string $serviceId)
    {
        try {
            $branch = Branch::find($branchId);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch not found'
                ], 404);
            }

            $service = Service::find($serviceId);
            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            $serviceExists = $branch->services()->where('service_id', $serviceId)->exists();
            if ($serviceExists) {
                return response()->json([
                    'message' => 'Service already exists',
                    'status' => false
                ]);
            }

            $data = $branch->services()->attach($serviceId);
            return response()->json([
                'message' => 'Service added successfully',
                'service' => $data,
                'status' => true
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => "Server Error",
                'status' => $e->getMessage()
            ]);
        }
    }

    public function changeServiceStatus(string $branchId, string $serviceId, Request $request)
    {
        try {
            $validate = $request->validate([
                'status' => 'required|in:active,inactive'
            ]);

            $branch = Branch::find($branchId);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch not found'
                ], 404);
            }

            $service = Service::find($serviceId);
            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            $service = $branch->services()->where('service_id', $serviceId)->first();
            $service->pivot->status = $request->status;
            $service->pivot->save();

            return response()->json([
                'status' => true,
                'message' => 'Successfully updated status',
                'service' => $service,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Server Error',
                'error' => $e->getMessage(),
                'status' => false
            ], 500);
        }
    }

    public function archiveService(string $branchId, string $serviceId)
    {
        try {
            $branch = Branch::find($branchId);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch not found'
                ], 404);
            }

            $service = Service::find($serviceId);
            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            $branch_service = $branch->services()->where('service_id', $serviceId)->first();
            if (!$branch_service) {
                return response()->json([
                    'message' => 'The service does not exist in branch',
                    'status' => false
                ], 404);
            }

            $branch_service->pivot->delete();
            $branch_service->save();

            return response()->json([
                'status' => true,
                'message' => 'Service Archived successfully',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error',
                'error' => $e->getMessage()
            ]);
        }
    }

    public function restoreService(string $branchId, string $serviceId)
    {
        try {
            $branch = Branch::find($branchId);
            if (!$branch) {
                return response()->json([
                    'status' => false,
                    'message' => 'Branch not found'
                ], 404);
            }

            $service = Service::find($serviceId);
            if (!$service) {
                return response()->json([
                    'status' => false,
                    'message' => 'Service not found'
                ], 404);
            }

            $branch_service = $branch->services()->where('service_id', $serviceId)->first();
            if (!$branch_service) {
                return response()->json([
                    'message' => 'The service does not exist in branch',
                    'status' => false
                ], 404);
            }

            $branch_service->pivot->restore();
            $branch_service->save();

            return response()->json([
                'status' => true,
                'message' => 'Service Restored successfully',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Server Error',
                'error' => $e->getMessage()
            ]);
        }
    }


    public function getCityFromCoordinates()
    {
        $branches = Branch::get();
        $results = [];

        $knownCities = ["Lahore", "Karachi", "Islamabad", "Gujranwala", "Sahiwal", "Faisalabad", "Gilgit"];

        foreach ($branches as $branch) {
            try {
                $url = "https://nominatim.openstreetmap.org/reverse?lat={$branch->latitude}&lon={$branch->longitude}&format=json&accept-language=en";

                $response = Http::withHeaders([
                    'User-Agent' => 'DQMS'
                ])->get($url);

                if ($response->failed()) {
                    $results[] = [
                        'branch' => $branch,
                        'city' => null,
                        'error' => 'API Request Failed'
                    ];
                    continue;
                }

                $data = $response->json();
                $city = null;

                // Try structured address first
                if (isset($data['address'])) {
                    $address = $data['address'];
                    $candidates = [
                        $address['city'] ?? null,
                        $address['town'] ?? null,
                        $address['village'] ?? null,
                        $address['municipality'] ?? null,
                        $address['district'] ?? null,
                        $address['state'] ?? null,
                    ];

                    foreach ($candidates as $candidate) {
                        if (!$candidate) continue;
                        foreach ($knownCities as $knownCity) {
                            if (stripos($candidate, $knownCity) !== false) {
                                $city = $knownCity;
                                break 2;
                            }
                        }
                    }
                }

                // Fallback: try matching known cities in display_name
                if (!$city && isset($data['display_name'])) {
                    foreach ($knownCities as $knownCity) {
                        if (stripos($data['display_name'], $knownCity) !== false) {
                            $city = $knownCity;
                            break;
                        }
                    }
                }

                if (!$city) {
                    $city = 'Unknown City';
                }

                $results[] = [
                    'branch' => $branch,
                    'city' => $city,
                ];
            } catch (\Exception $e) {
                $results[] = [
                    'branch' => $branch,
                    'city' => null,
                    'error' => $e->getMessage()
                ];
            }
        }

        return response()->json([
            'status' => true,
            'results' => $results
        ]);
    }


    public function getCities()
    {

        $cities = Branch::distinct()->pluck('city');

        return response()->json([
            'status' => true,
            'cities' => $cities
        ]);
    }

    public function getBranchesInCity($city)
    {
        $branches = Branch::with('employees.user')->where('status', 'active')->where('city', $city)->get();

        if (!$branches) {
            return response()->json([
                'status' => false,
                'message' => 'No branch offering this service'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'branches' => $branches
        ]);
    }

    public function getBranchesInCityWithoutManagers($city)
    {

        $branches = Branch::with('employees.user')->where('city', $city)->get();

        $managers = Employee::where('role', 'manager')->get();

        $branchesWithoutManager = [];

        foreach ($branches as $branch) {
            $hasManager = false;

            foreach ($managers as $manager) {
                if ($manager->branch_id === $branch->id) {
                    $hasManager = true;
                    break;
                }
            }

            if (!$hasManager) {
                $branchesWithoutManager[] = ($branch);
            }
        }

        return response()->json([
            'branches' => $branchesWithoutManager
        ], 200);
    }

    public function getNewBranchCode()
    {

        try {
            $lastBranch = Branch::orderBy('id', 'desc')->first();

            if (!$lastBranch) {
                return response()->json([
                    'status' => true,
                    'code' => 'B-101'
                ], 200);
            }

            $string = $lastBranch->code;
// Split the string into an array using the hyphen as a separator
            $parts = explode('-', $string);
            $newCode = $parts[1] + 1;

            return response()->json([
                'status' => true,
                'branchCode' => 'B-' . $newCode
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
