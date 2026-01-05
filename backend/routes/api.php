<?php

use App\Http\Controllers\Api\PushController;
use App\Http\Controllers\BranchController;
use App\Http\Controllers\CounterController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\TokenController;
use App\Utils\Dashboard;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;


Route::prefix('user')->group(function () {

    Route::post('/create', [UserController::class, 'create']);
    Route::post('/login', [UserController::class, 'login'])->name('login');
    Route::middleware(["auth:sanctum"])->post('/logout', [UserController::class, 'logout']);

    Route::middleware(["auth:sanctum"])->patch('/update/{id}', [UserController::class, 'update']);
    Route::middleware(["auth:sanctum"])->patch('/update/password/{id}', [UserController::class, 'updatePassword']);
    Route::patch('/archive/{id}', [UserController::class, 'archive']);
    Route::patch('/restore/{id}', [UserController::class, 'restore']);

    Route::get('/getusers', [UserController::class, 'getUsers']);
    Route::middleware(['auth:sanctum'])->get('/getuser/{id}', [UserController::class, 'getUserById']);

    Route::get('/search', [UserController::class, 'getUserByQuery']);

    Route::post('/reset-password', [UserController::class, 'resetPassword']);
    // This satisfies the URL generator so you can see the link in your logs
    Route::get('/reset-password/{token}', function ($token) {
        return "Reset Page for token: " . $token;
    })->name('password.reset');
});

Route::prefix('employee')->group(function () {
    Route::middleware(['auth:sanctum', 'role:admin'])->post('/create/manager/{id}/{branchId}', [EmployeeController::class, 'createManager']);
    Route::middleware(['auth:sanctum', 'role:admin'])->post('/create/agent/{id}/{branchId}', [EmployeeController::class, 'createAgent']);
    Route::patch('/archive/{id}', [EmployeeController::class, 'archive']);
    Route::patch('/restore/{id}', [EmployeeController::class, 'restore']);
    Route::get('/get/managers', [EmployeeController::class, 'getManagers']);
    Route::get('/get/agents/{branchId}', [EmployeeController::class, 'getAgents']);
    Route::patch('/change/status/{id}', [EmployeeController::class, 'changeStatus']);
    Route::get('/get/employee/{id}', [EmployeeController::class, 'getEmployeeById']);
    Route::get('/assign/branch/{id}/{branchId}', [EmployeeController::class, 'assignBranch']);
    Route::get('/assign/counter/{id}/{branchId}/{counterId}', [EmployeeController::class, 'assignCounter']);
    Route::get('/get/archived/employees', [EmployeeController::class, 'getArchivedEmployees']);
    Route::get('/archived/agents/{branchId}', [EmployeeController::class, 'getArchivedAgents']);
    Route::middleware(['auth:sanctum','role:admin'])->get('/get/employees',[EmployeeController::class, 'getEmployees']);
});

Route::prefix('branch')->group(function () {
    Route::post('/create', [BranchController::class, 'create']);

    Route::patch('/update/{id}', [BranchController::class, 'update']);
    Route::patch('/update/status/{id}', [BranchController::class, 'updateStatus']);
    Route::patch('/update/status/{id}/{status}', [BranchController::class, 'updateActiveStatus']);
    Route::patch('/archive/{id}', [BranchController::class, 'archive']);
    Route::patch('/restore/{id}', [BranchController::class, 'restore']);

    Route::middleware(['auth:sanctum', 'role:admin'])->get('/getbranches', [BranchController::class, 'getBranches']);
    Route::get('/getbranch/{id}', [BranchController::class, 'getBranchById']);
    Route::get('/get/archived/branches', [BranchController::class, 'getArchivedBranches']);
    Route::get('/get/branches/without/managers', [BranchController::class, 'getBranchesWithoutManagers']);
    Route::get('/get/cities/coordinates', [BranchController::class, 'getCityFromCoordinates']);
    Route::get('/get/cities', [BranchController::class, 'getCities']);
    Route::get('/get/branches/{city}', [BranchController::class, 'getBranchesInCity']);
    Route::get('/new/branch-code', [BranchController::class, 'getNewBranchCode']);

    Route::post('/add/service/{branchId}/{serviceId}', [BranchController::class, 'addService']);
    Route::patch('/change/service/status/{branchId}/{serviceId}', [BranchController::class, 'changeServiceStatus']);
    Route::patch('/archive/service/{branchId}/{serviceId}', [BranchController::class, 'archiveService']);
    Route::patch('/restore/service/{branchId}/{serviceId}', [BranchController::class, 'restoreService']);
});

Route::prefix('service')->group(function () {
    Route::post('/create', [ServiceController::class, 'create']);

    Route::patch('/update/{id}', [ServiceController::class, 'update']);
    Route::patch('/archive/{id}', [ServiceController::class, 'archive']);
    Route::patch('/restore/{id}', [ServiceController::class, 'restore']);

    Route::get('/getservices', [ServiceController::class, 'getServices']);
    Route::get('/getservice/{id}', [ServiceController::class, 'getServiceById']);
    Route::get('/get/archived/services', [ServiceController::class, 'getArchivedServices']);
    Route::get('/get/services/not-booked/{userId}', [ServiceController::class, 'getServicesNotBooked']);
    Route::get('/get/cities/{serviceId}', [ServiceController::class, 'getCitiesHavingService']);
    Route::get('/get/service/branches/{serviceId}', [ServiceController::class, 'serviceActiveInBranches']);
    Route::get('/get/branch/service/{id}', [ServiceController::class, 'getBranchServices']);
    Route::get('/get/branch/noservice/{id}', [ServiceController::class, 'servicesNotInBranch']);
    Route::get('/get/branch/archived/services/{id}', [ServiceController::class, 'getBranchArchivedServices']);
});

Route::prefix('counter')->group(function () {
    Route::post('create/{branch_id}', [CounterController::class, 'create']);

    Route::patch('update/{id}', [CounterController::class, 'update']);
    Route::patch('update/status/{id}', [CounterController::class, 'updateCounterStatus']);
    Route::patch('archive/{id}', [CounterController::class, 'archive']);
    Route::patch('restore/{id}', [CounterController::class, 'restore']);

    Route::get('/get/counters/{branchId}', [CounterController::class, 'getBranchCounters']);
    Route::get('/get/free/counters/{branchId}', [CounterController::class, 'getFreeBranchCounters']);
    Route::get('/getcounter/{id}', [CounterController::class, 'getCounterById']);
    Route::get('/get/counter/services/{id}', [CounterController::class, 'getCounterServices']);
    Route::get('/get/missing/services/{branchId}/{counterId}', [CounterController::class, 'getServicesNotInCounter']);
    Route::get('/get/available/counters/{branchId}/{serviceId}', [CounterController::class, 'getAvailableCountersForBooking']);
    Route::patch('/add/service/{counterId}/{serviceId}', [CounterController::class, 'addService']);
    Route::patch('/change/service/status/{counterId}/{serviceId}', [CounterController::class, 'changeStatus']);
    Route::get('/new/counter/number/{branchId}', [CounterController::class, 'getNewCounterNumber']);

});

Route::middleware('auth:sanctum')->prefix('dashboard')->group(function () {
    Route::middleware('role:admin')->get('/admin', [Dashboard::class, 'admin']);
    Route::middleware('role:manager')->get('/manager', [Dashboard::class, 'manager']);
    Route::middleware('role:service_agent')->get('/agent', [Dashboard::class, 'agent']);
    Route::middleware('role:service_agent')->get('/token/data', [Dashboard::class, 'getTokenData']);
    Route::middleware('role:service_agent')->get('/chart/data', [Dashboard::class, 'chartData']);
});

Route::prefix('token')->group(function () {
    Route::post('/create/{branch_id}/{counter_id}/{service_id}/{user_id}', [TokenController::class, 'create']);
    Route::patch('/update/status/{id}', [TokenController::class, 'updateStatus']);
    Route::patch('/redirect/{id}', [TokenController::class, 'redirect']);

    Route::get('/get/next/{counterId}', [TokenController::class, 'getNextToken']);
    Route::get('/get/queue/{counterId}', [TokenController::class, 'getQueue']);
    Route::get('/get/{id}', [TokenController::class, 'getToken']);
    Route::get('/current/token/{counterId}', [TokenController::class, 'getCurrentToken']);
    Route::get('/assign/token/{counterId}/{tokenId}', [TokenController::class, 'assignToken']);
    Route::get('/my/tokens/{userId}', [TokenController::class, 'getMyTokens']);

    Route::get('/get/redirected/{id}', [TokenController::class, 'getRedirectedTokens']);
    Route::get('/get/redirected/token/counters/{branchId}/{tokenId}', [TokenController::class, 'getCountersOfferingServiceOfToken']);
});

Route::post('/notifications/subscribe', [PushController::class, 'store']);
Route::get('/test-push/{id}', function($id) {
    $user = \App\Models\User::find($id);
    $user->notify(new \App\Notifications\TicketAssignedNotification());
    return "Notification sent to User " . $id;
});
