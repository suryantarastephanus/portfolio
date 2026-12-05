<?php

namespace App\Http\Controllers;

use App\Models\Certificate;
use App\Models\ContactMessage;
use App\Models\PortfolioComment;
use App\Models\Project;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the portfolio & Neon keep-alive dashboard.
     */
    public function index(Request $request): Response
    {
        return Inertia::render('dashboard', [
            'stats' => [
                'total_users' => User::count(),
                'total_projects' => Project::count(),
                'total_certificates' => Certificate::count(),
                'total_comments' => PortfolioComment::count(),
                'unread_messages' => ContactMessage::where('is_read', false)->count(),
                'php_version' => PHP_VERSION,
                'laravel_version' => app()->version(),
                'environment' => app()->environment(),
                'neon_last_ping_at' => Cache::get('neon_last_ping_at'),
                'neon_last_ping_latency_ms' => Cache::get('neon_last_ping_latency_ms'),
            ],
            'messages' => ContactMessage::query()->latest()->limit(20)->get(),
            'comments' => PortfolioComment::query()->orderByDesc('is_pinned')->latest()->limit(20)->get(),
        ]);
    }
}
