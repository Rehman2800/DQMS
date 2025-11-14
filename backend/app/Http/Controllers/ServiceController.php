<?php

namespace App\Http\Controllers;

use App\Models\Service;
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

        } catch(\Exception $e) {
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

        } catch(\Exception $e) {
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

        } catch(\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to archive service due to server error',
                'error' => $e->getMessage()
            ], 500);
        }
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

        } catch(\Exception $e) {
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

        } catch(\Exception) {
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

        } catch(\Exception) {
            return response()->json([
                'status' => false,
                'message' => 'Server error'
            ], 500);
        }
    }
}
