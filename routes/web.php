<?php

use App\Http\Controllers\Admin\PortfolioManagementController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HealthController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'index'])->name('home');
Route::get('/projects/{project:slug}', [PortfolioController::class, 'show'])->name('projects.show');
Route::post('/comments', [PortfolioController::class, 'storeComment'])->name('comments.store');
Route::post('/contact', [PortfolioController::class, 'storeContact'])->name('contact.store');
Route::get('/api/health', HealthController::class)->name('api.health');
Route::get('/api/version', fn () => response()->json([
    'version' => config('version.current'),
    'released_at' => config('version.released_at'),
    'changelog' => config('version.changelog'),
]))->name('api.version');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::resource('users', UserController::class);

    Route::patch('admin/comments/{comment}/pin', [PortfolioManagementController::class, 'togglePinComment'])->name('admin.comments.pin');
    Route::delete('admin/comments/{comment}', [PortfolioManagementController::class, 'deleteComment'])->name('admin.comments.destroy');
    Route::patch('admin/messages/{contactMessage}/read', [PortfolioManagementController::class, 'markMessageRead'])->name('admin.messages.read');
    Route::delete('admin/messages/{contactMessage}', [PortfolioManagementController::class, 'deleteMessage'])->name('admin.messages.destroy');
});

require __DIR__.'/settings.php';
