<?php

return [
    'current' => '1.0.1',
    'released_at' => '2026-12-05',
    'changelog' => [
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
                'Implementasi UI Portofolio V5 (Opsi A: Deep Space Indigo-Violet + Space Grotesk & Archivo) dengan optimasi ui-ux-pro-max.',
                'Database Neon PostgreSQL dengan mekanisme keep-alive otomatis setiap 4 menit (db:keep-alive, Supervisor scheduler, & /api/health).',
                'Integrasi 5 proyek produksi nyata beserta galeri screenshot multi-role & Lightbox modal (Waroeng POS, Kost Prapatan Senen, LansiaCare, SIPS, Internal Ticketing System).',
                'Papan komentar publik, formulir kontak ke database, & Admin Control Center (/dashboard).',
            ],
        ],
    ],
];
