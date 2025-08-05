<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\TrainingCenterController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/login', [UserController::class, 'login']);
// Route::get('/user', [UserController::class, 'index']);
Route::post('/register', [UserController::class, 'store']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/logout', [UserController::class, 'logout']);
    
    // Protected trainee routes
    Route::apiResource('trainees', TrainingCenterController::class);
});

Route::get('/training-centers', [TrainingCenterController::class, 'listTrainingCenters']);

// http://localhost:8000/api/trainees
