<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;

class NeonKeepAliveCommand extends Command
{
    /**
     * The name and signature of the console command.
     */
    protected $signature = 'db:keep-alive';

    /**
     * The console command description.
     */
    protected $description = 'Ping Neon PostgreSQL with SELECT 1 to prevent compute auto-suspend';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        try {
            $startedAt = microtime(true);
            DB::connection()->select('SELECT 1 AS alive');
            $latencyMs = round((microtime(true) - $startedAt) * 1000, 2);

            Cache::put('neon_last_ping_at', now()->toIso8601String(), now()->addHours(24));
            Cache::put('neon_last_ping_latency_ms', $latencyMs, now()->addHours(24));

            $this->info("Neon DB alive ({$latencyMs} ms)");

            return self::SUCCESS;
        } catch (Throwable $e) {
            $this->error('Neon DB ping failed: '.$e->getMessage());

            return self::FAILURE;
        }
    }
}
