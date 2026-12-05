<?php

use App\Http\Controllers\HealthController;
use Illuminate\Support\Facades\Route;

Route::get('/health', HealthController::class)->name('api.health');
Route::get('/version', fn () => response()->json([
    'version' => config('version.current'),
    'released_at' => config('version.released_at'),
    'changelog' => config('version.changelog'),
]))->name('api.version');
