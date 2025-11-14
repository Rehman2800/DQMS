<?php

use App\Http\Controllers\BranchController;
use App\Http\Controllers\CounterController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\TokenController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;

Route::prefix('user')->group(function () {
    Route::post('/create', [UserController::class, 'create']);
    Route::post('/login', [UserController::class, 'login']);
    Route::post('/logout', [UserController::class, 'logout'])->middleware("auth:sanctum");

    Route::patch('/update/{id}', [UserController::class, 'update']);
    Route::patch('/update/password/{id}', [UserController::class, 'updatePassword']);
    Route::patch('/archive/{id}', [UserController::class, 'archive']);
    Route::patch('/restore/{id}', [UserController::class, 'restore']);

    Route::get('/getusers', [UserController::class, 'getUsers']);
    Route::get('/getuser/{id}', [UserController::class, 'getUserById']);

    Route::get('/search', [UserController::class, 'getUserByQuery']);
});

Route::prefix('employee')->group(function () {
    Route::post('/create/manager/{id}', [EmployeeController::class, 'createManager']);
    Route::post('/create/agent/{id}/{branchId}/{counterId}', [EmployeeController::class, 'createAgent']);
    Route::patch('/archive/{id}', [EmployeeController::class, 'archive']);
    Route::patch('/restore/{id}', [EmployeeController::class, 'restore']);
    Route::get('/get/managers', [EmployeeController::class, 'getManagers']);
    Route::patch('/change/status/{id}', [EmployeeController::class, 'changeStatus']);
    Route::get('/get/employee/{id}', [EmployeeController::class, 'getEmployeeById']);
    Route::get('/assign/branch/{id}/{branchId}', [EmployeeController::class, 'assignBranch']);
});

Route::prefix('branch')->group(function () {
    Route::post('/create', [BranchController::class, 'create']);

    Route::patch('/update/{id}', [BranchController::class, 'update']);
    Route::patch('/update/status/{id}', [BranchController::class, 'updateStatus']);
    Route::patch('/update/status/{id}/{status}', [BranchController::class, 'updateActiveStatus']);
    Route::patch('/archive/{id}', [BranchController::class, 'archive']);
    Route::patch('/restore/{id}', [BranchController::class, 'restore']);

    Route::get('/getbranches', [BranchController::class, 'getBranches']);
    Route::get('/getbranch/{id}', [BranchController::class, 'getBranchById']);
    Route::get('/get/branches/without/managers', [BranchController::class, 'getBranchesWithoutManagers']);
});

Route::prefix('service')->group(function () {
    Route::post('/create', [ServiceController::class, 'create']);

    Route::patch('/update/{id}', [ServiceController::class, 'update']);
    Route::patch('/archive/{id}', [ServiceController::class, 'archive']);
    Route::patch('/restore/{id}', [ServiceController::class, 'restore']);

    Route::get('/getservices', [ServiceController::class, 'getServices']);
    Route::get('/getservice/{id}', [ServiceController::class, 'getServiceById']);
});

Route::prefix('counter')->group(function () {
    Route::post('create/{branch_id}', [CounterController::class, 'create']);

    Route::patch('update/{id}', [CounterController::class, 'update']);
    Route::patch('archive/{id}', [CounterController::class, 'archive']);
    Route::patch('restore/{id}', [CounterController::class, 'restore']);

    Route::get('/getcounters/{branch_id}', [CounterController::class, 'getBranchCounters']);
    Route::get('/getcounter/{id}', [CounterController::class, 'getCounterById']);
});

Route::prefix('token')->group(function() {
    Route::post('/create/{branch_id}/{counter_id}/{service_id}/{user_id}', [TokenController::class, 'create']);
    Route::patch('/update/status/{id}/{status}', [TokenController::class, 'updateStatus']);
    Route::patch('/redirect/{id}', [TokenController::class, 'redirect']);
});
