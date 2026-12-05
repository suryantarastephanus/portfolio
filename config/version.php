<?php

return [
    'current' => '1.1.2',
    'released_at' => '2026-12-05',
    'changelog' => [
        [
            'version' => '1.1.2',
            'date' => '2026-12-05',
            'title' => 'Unified Website & App Brand Logo',
            'changes' => [
                'Mengganti AppLogoIcon (Dashboard, Auth Login/Register, Sidebar, Header) dan Footer agar menggunakan logo kustom Teten.dev (sama dengan favicon.svg).',
            ],
        ],
        [
            'version' => '1.1.1',
            'date' => '2026-12-05',
            'title' => 'Custom Teten.dev Logo & Favicon Set',
            'changes' => [
                'Pembuatan logo kustom Teten.dev (Precision Telemetry monogram T_ dengan titik sinyal emerald) untuk favicon.svg, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, dan favicon.ico.',
                'Sinkronisasi ikon brand di Navbar menggunakan logo /favicon.svg.',
            ],
        ],
        [
            'version' => '1.1.0',
            'date' => '2026-12-05',
            'title' => 'Impeccable Redesign — Precision Instrument Telemetry Deck',
            'changes' => [
                'Redesign penuh ke arah visual Precision Instrument Telemetry Deck (#0B0F17 matte slate, #111622 titanium, hairline 1px borders, #10B981 signal-emerald, #3B82F6 cobalt, tipografi Barlow & JetBrains Mono).',
                'Interactive Live System Inspector langsung di viewport pertama untuk meninjau ke-5 sistem produksi nyata.',
                'Alur 3-Station Delivery Method (01 Vibe Coding → 02 QA Engineering → 03 Hosting Technology) & galeri berindeks PLATE 01–05.',
            ],
        ],
        [
            'version' => '1.0.1',
            'date' => '2026-12-05',
            'title' => 'GitHub Metadata & Clean Repository Links',
            'changes' => [
                'Pembaruan README.md utama portofolio dengan tautan produksi EasyPanel, repositori GitHub, serta tabel dossier 5 proyek.',
                'Pembaruan tautan Repository pada App Header ke github.com/suryantarastephanus/portfolio.',
                'Normalisasi repo_url seluruh proyek di PortfolioSeeder agar mengarah langsung ke halaman repositori GitHub.',
            ],
        ],
        [
            'version' => '1.0.0',
            'date' => '2026-12-05',
            'title' => 'Initial Portfolio Release & Neon Keep-Alive',
            'changes' => [
                'Implementasi awal portofolio (Laravel 13 + Inertia v3 + React 19 + Neon PostgreSQL keep-alive) dengan 5 proyek produksi nyata.',
            ],
        ],
    ],
];
