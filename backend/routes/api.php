<?php

use App\Http\Controllers\BranchController;
use App\Http\Controllers\CounterController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\FcmController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\TokenController;
use App\Utils\Dashboard;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;


// Public Routes
Route::prefix('users')->group(function () {
    Route::apiResource('user', UserController::class)->only('store');
    Route::post('/login', [UserController::class, 'login'])->name('login');

    //Working on it
    Route::post('/reset-password', [UserController::class, 'resetPassword']);
    Route::get('/reset-password/{token}', function ($token) {
        return response()->json(['token' => $token]);
    })->name('password.reset');
    Route::get('/search', [UserController::class, 'getUserByQuery']);
});


// Protected Routes
Route::prefix('users')->middleware('auth:sanctum')->group(function () {
    Route::apiResource('user', UserController::class)->only(['show', 'update']);

    Route::post('/logout', [UserController::class, 'logout']);
    Route::patch('/{user}/update-password', [UserController::class, 'updatePassword']);


    Route::middleware('role:admin')->group(function () {
        Route::patch('user/restore/{id}', [UserController::class, 'restore']);

        Route::patch('/{id}/restore', [UserController::class, 'restore']);

        Route::apiResource('user', UserController::class)->only(['index', 'destroy']);
    });

});


Route::middleware('auth:sanctum')->prefix('employees')->group(function () {

    Route::middleware('role:admin')->group(function () {
        Route::apiResource('employee', EmployeeController::class)->only(['index', 'store', 'update', 'destroy']);

        Route::patch('/restore/{id}', [EmployeeController::class, 'restore']);
        Route::get('/get/managers', [EmployeeController::class, 'getManagers']);
        Route::get('/get/agents', [EmployeeController::class, 'getAgents']);
        Route::get('/assign/branch/{id}/{branchId}', [EmployeeController::class, 'assignBranch']);

        Route::get('/get/archived/employees', [EmployeeController::class, 'getArchivedEmployees']);
        Route::get('/archived/agents/{branchId}', [EmployeeController::class, 'getArchivedAgents']);
        Route::post('/alert/{id}', [EmployeeController::class, 'alertEmployee']);
        Route::patch('/remove/branch/{id}', [EmployeeController::class, 'removeBranch']);

    });

    Route::middleware('role:manager')->group(function () {
        Route::get('/get/agents/{branchId}', [EmployeeController::class, 'getBranchAgents']);
        Route::get('/assign/counter/{id}/{branchId}/{counterId}', [EmployeeController::class, 'assignCounter']);
        Route::patch('/remove/counter/{id}', [EmployeeController::class, 'removeCounter']);
    });

    Route::middleware('role:admin,manager')->group(function () {
        Route::apiResource('employee', EmployeeController::class)->only('show');
    });

});


Route::middleware('auth:sanctum')->prefix('branches')->group(function () {
    Route::get('/{city}', [BranchController::class, 'getBranchesInCity']);

    Route::middleware('role:admin')->group(function () {
        // Correct way: separate strings in the array
        Route::apiResource('branch', BranchController::class)->only(['index', 'store', 'update', 'destroy']);

        Route::patch('/update/status/{id}', [BranchController::class, 'updateStatus']);
        Route::patch('/update/status/{id}/{status}', [BranchController::class, 'updateActiveStatus']);
        Route::patch('/restore/{id}', [BranchController::class, 'restore']);

        Route::get('/get/archived/branches', [BranchController::class, 'getArchivedBranches']);
        Route::get('/get/branches/without/managers', [BranchController::class, 'getBranchesWithoutManagers']);
        Route::get('/get/cities/coordinates', [BranchController::class, 'getCityFromCoordinates']);
        Route::get('/get/cities', [BranchController::class, 'getCities']);

        Route::get('/agents/{city}', [BranchController::class, 'getBranchesforAgents']);
        Route::get('/without/managers/{city}', [BranchController::class, 'getBranchesInCityWithoutManagers']);
        Route::get('/new/branch-code', [BranchController::class, 'getNewBranchCode']);
    });

    Route::middleware('role:manager')->group(function () {
        Route::post('/add/service/{branchId}/{serviceId}', [BranchController::class, 'addService']);
        Route::patch('/change/service/status/{branchId}/{serviceId}', [BranchController::class, 'changeServiceStatus']);
        Route::patch('/archive/service/{branchId}/{serviceId}', [BranchController::class, 'archiveService']);
        Route::patch('/restore/service/{branchId}/{serviceId}', [BranchController::class, 'restoreService']);
    });

    Route::middleware(['role:admin,manager'])->group(function () {
        Route::apiResource('branch', BranchController::class)->only('show');
    });
});


Route::middleware('auth:sanctum')->prefix('services')->group(function () {

    Route::middleware('role:admin')->group(function () {
        Route::apiResource('service', ServiceController::class);
        Route::patch('/restore/{id}', [ServiceController::class, 'restore']);
        Route::get('/get/archived/services', [ServiceController::class, 'getArchivedServices']);
    });

    Route::middleware('role:manager')->group(function () {
        Route::get('/get/service/branches/{serviceId}', [ServiceController::class, 'serviceActiveInBranches']);
        Route::get('/get/branch/service/{id}', [ServiceController::class, 'getBranchServices']);
        Route::get('/get/branch/noservice/{id}', [ServiceController::class, 'servicesNotInBranch']);
        Route::get('/get/branch/archived/services/{id}', [ServiceController::class, 'getBranchArchivedServices']);
    });


    Route::get('/get/services/not-booked/{userId}', [ServiceController::class, 'getServicesNotBooked']);
    Route::get('/get/cities/{serviceId}', [ServiceController::class, 'getCitiesHavingService']);

});


Route::middleware('auth:sanctum')->prefix('counters')->group(function () {

    Route::middleware('role:manager')->group(function () {
        Route::apiResource('counter', CounterController::class);
        Route::get('/get/counters/{branchId}', [CounterController::class, 'getBranchCounters']);
        Route::patch('restore/{id}', [CounterController::class, 'restore']);
        Route::get('/get/counter/services/{id}', [CounterController::class, 'getCounterServices']);
        Route::patch('/change/service/status/{counterId}/{serviceId}', [CounterController::class, 'changeStatus']);
        Route::get('/get/missing/services/{branchId}/{counterId}', [CounterController::class, 'getServicesNotInCounter']);
    });


    Route::get('/get/free/counters/{branchId}', [CounterController::class, 'getFreeBranchCounters']);


    Route::get('/get/available/counters/{branchId}/{serviceId}', [CounterController::class, 'getAvailableCountersForBooking']);
    Route::patch('/add/service/{counterId}/{serviceId}', [CounterController::class, 'addService']);

    Route::get('/new/counter/number/{branchId}', [CounterController::class, 'getNewCounterNumber']);

});


Route::middleware('auth:sanctum')->prefix('dashboards')->group(function () {
    Route::middleware('role:admin')->get('/admin', [Dashboard::class, 'admin']);
    Route::middleware('role:manager')->get('/manager', [Dashboard::class, 'manager']);
    Route::middleware('role:service_agent')->get('/agent', [Dashboard::class, 'agent']);
    Route::middleware('role:service_agent')->get('/token/data', [Dashboard::class, 'getTokenData']);
    Route::middleware('role:service_agent')->get('/chart/data', [Dashboard::class, 'chartData']);
});


Route::middleware('auth:sanctum')->prefix('tokens')->group(function () {

    Route::apiResource('token', TokenController::class)->only(['index', 'store', 'show']);

    Route::patch('/redirect/{id}', [TokenController::class, 'redirect']);
    Route::get('/current/token/{counterId}', [TokenController::class, 'getCurrentToken']);
    Route::get('/assign/token/{counterId}/{tokenId}', [TokenController::class, 'assignToken']);
    Route::get('/my/tokens/{userId}', [TokenController::class, 'getMyTokens']);
    Route::get('/get/queue/{counterId}', [TokenController::class, 'getQueue']);


    Route::middleware('role:service_agent')->group(function () {
        Route::apiResource('token', TokenController::class)->only('update');
        Route::get('/get/next/{counterId}', [TokenController::class, 'getNextToken']);

    });

    Route::middleware('role:manager')->group(function () {
        Route::get('/get/redirected/{id}', [TokenController::class, 'getRedirectedTokens']);
        Route::get('/get/redirected/token/counters/{branchId}/{tokenId}', [TokenController::class, 'getCountersOfferingServiceOfToken']);
    });

});


Route::post('/fcm-token', [FcmController::class, 'updateToken']);
