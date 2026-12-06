<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ContactMessageController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\PartnerController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::middleware('throttle:5,1')
    ->post('/contact-messages', [ContactMessageController::class, 'store']);


// services routes
Route::get('/services', [ServiceController::class, 'index']);

Route::get('/services/{slug}', [ServiceController::class, 'show']);

// projects routes
Route::get('/projects', [ProjectController::class, 'index']);

Route::get('/projects/{slug}', [ProjectController::class, 'show']);

// partners routes
Route::get('/partners', [PartnerController::class, 'index']);

Route::get('/partners/{slug}', [PartnerController::class, 'show']);
