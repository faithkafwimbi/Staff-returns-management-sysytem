<?php
use App\Http\Controllers\{AuthController,EmployeeController,ReturnController};
use Illuminate\Support\Facades\Route;

Route::post('/login',[AuthController::class,'login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout',[AuthController::class,'logout']);
    Route::get('/lookups',[ReturnController::class,'lookups']);
    Route::apiResource('employees',EmployeeController::class);
    Route::get('/returns',[ReturnController::class,'index']);
    Route::post('/returns/generate',[ReturnController::class,'generate']);
    Route::get('/returns/{return}',[ReturnController::class,'show']);
    Route::post('/returns/{return}/submit',[ReturnController::class,'submit']);
    Route::get('/reports/shortages',[ReturnController::class,'shortages']);
});
