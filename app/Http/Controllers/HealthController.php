<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;

class HealthController extends Controller
{
    /**
     * Lightweight health & Neon keep-alive endpoint.
     */
    public function __invoke(): JsonResponse
    {
        try {
            $startedAt = microtime(true);
            DB::connection()->select('SELECT 1 AS alive');
            $latencyMs = round((microtime(true) - $startedAt) * 1000, 2);

            Cache::put('neon_last_ping_at', now()->toIso8601String(), now()->addHours(24));
            Cache::put('neon_last_ping_latency_ms', $latencyMs, now()->addHours(24));

            return response()->json([
                'status' => 'ok',
                'database' => 'connected',
                'driver' => DB::connection()->getDriverName(),
                'latency_ms' => $latencyMs,
                'timestamp' => now()->toIso8601String(),
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'status' => 'error',
                'database' => 'disconnected',
                'message' => $e->getMessage(),
            ], 503);
        }
    }
}
