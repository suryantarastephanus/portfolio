<?php

namespace Database\Seeders;

use App\Models\Certificate;
use App\Models\PortfolioComment;
use App\Models\Project;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'slug' => 'waroeng-pos',
                'title' => 'Waroeng POS & Mini-ERP SaaS',
                'subtitle' => 'Sistem Kasir Sub-100ms & Mini-ERP Presisi Tinggi untuk Jaringan Minimarket (Multi-Tenant SaaS)',
                'category' => 'SaaS & Retail ERP',
                'pillars' => ['Vibe Coding', 'QA Engineering', 'Hosting Technology'],
                'description' => 'Platform SaaS kasir minimarket multi-tenant berkecepatan sub-100ms dengan arsitektur 4 role (Super Admin, Tenant Admin, Supervisor, Kasir), penghitungan laba kotor FIFO HPP real-time, pembayaran QRIS dinamis, dual-screen customer display, rekonsiliasi Blind Close, serta Universal Security Audit Trail.',
                'features' => [
                    'Engine Kasir Sub-100ms dengan full-keyboard shortcuts (F1–F9) dan fast keys non-barcode',
                    'Multi-UOM (Pcs → Bungkus → Renceng → Dus) & Multi-Tier Pricing (Retail vs Trader/Grosir)',
                    'Dynamic QRIS CRC16 otomatis, Tunai, dan Kasbon pelanggan dengan limit kredit',
                    'Rekonsiliasi Shift Kasir Blind Close & Otorisasi PIN Supervisor untuk void/diskon',
                    'Dashboard Intelijen Toko (FIFO HPP real-time, jam sibuk, & rekomendasi product bundling)',
                    'SaaS Multi-Tenant Portal dengan manajemen paket langganan, feature flags, dan impersonation',
                ],
                'tech_stack' => ['Laravel', 'React 19', 'Inertia.js v3', 'TypeScript', 'Tailwind CSS v4', 'PostgreSQL', 'Fortify & Passkeys', 'Docker'],
                'live_url' => 'https://waroeng.umkaem.my.id/',
                'repo_url' => 'https://github.com/suryantarastephanus/kasir',
                'thumbnail_path' => '/images/projects/waroeng-pos/tenant_admin_pos.png',
                'screenshots' => [
                    ['src' => '/images/projects/waroeng-pos/landing.png', 'label' => 'Landing Page Publik', 'role' => 'Public'],
                    ['src' => '/images/projects/waroeng-pos/tenant_admin_pos.png', 'label' => 'Terminal Kasir POS', 'role' => 'Tenant Admin'],
                    ['src' => '/images/projects/waroeng-pos/tenant_admin_dashboard.png', 'label' => 'Dashboard Intelijen Toko', 'role' => 'Tenant Admin'],
                    ['src' => '/images/projects/waroeng-pos/superadmin_dashboard.png', 'label' => 'SaaS Super Admin Portal', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/waroeng-pos/superadmin_tenants.png', 'label' => 'Manajemen Tenant Toko', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/waroeng-pos/superadmin_plans.png', 'label' => 'Paket & Fitur Langganan', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/waroeng-pos/tenant_admin_shifts.png', 'label' => 'Laporan Shift & Blind Close', 'role' => 'Tenant Admin'],
                    ['src' => '/images/projects/waroeng-pos/tenant_admin_promotions.png', 'label' => 'Dual-Screen Promo Pelanggan', 'role' => 'Tenant Admin'],
                    ['src' => '/images/projects/waroeng-pos/tenant_admin_cash-flows.png', 'label' => 'Buku Kas & Arus Keuangan', 'role' => 'Tenant Admin'],
                    ['src' => '/images/projects/waroeng-pos/tenant_admin_activity-logs.png', 'label' => 'Universal Security Audit Trail', 'role' => 'Tenant Admin'],
                    ['src' => '/images/projects/waroeng-pos/supervisor_dashboard.png', 'label' => 'Dashboard Supervisor Toko', 'role' => 'Supervisor'],
                    ['src' => '/images/projects/waroeng-pos/kasir_pos_terminal.png', 'label' => 'Terminal Operasional Kasir', 'role' => 'Kasir'],
                ],
                'status' => 'Live Production',
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'slug' => 'kostprapatansenen',
                'title' => 'Kost Prapatan Senen',
                'subtitle' => 'Sistem Manajemen Properti & Web Portal Kost Eksklusif (All-in-One Real Estate Platform)',
                'category' => 'Property & AI Automation',
                'pillars' => ['Vibe Coding', 'Hosting Technology'],
                'description' => 'Platform manajemen properti kost eksklusif terpadu yang menggabungkan website publik Hyper-Local SEO, Executive BI Dashboard 4 pilar operasional, heatmap okupansi 24 bulan, pembukuan kas & tabungan, serta Live Chat WhatsApp terintegrasi dengan AI Bot n8n & WAHA.',
                'features' => [
                    'Executive BI Dashboard dengan 4 pilar operasional (Okupansi, RevPAR, Likuiditas Kas, OER)',
                    'Interactive 24-Month Occupancy Heatmap untuk tiap unit kamar',
                    'WhatsApp Web-style Live Chat UI terhubung dengan n8n Workflow & WAHA API',
                    'Manajemen Unit Kamar (meteran PLN), Penghuni Aktif, & Buku Kas Operasional',
                    'Kalender Tugas Housekeeping, Pemeliharaan Fasilitas & Logbook Kejadian',
                    'CMS Artikel Hyper-Local SEO (TipTap), FAQ Interaktif, dan Testimoni Penghuni',
                ],
                'tech_stack' => ['Laravel', 'React 19', 'Inertia.js v3', 'TypeScript', 'Tailwind CSS v4', 'PostgreSQL', 'n8n & WAHA', 'Nixpacks'],
                'live_url' => 'https://kostprapatansenen.com/',
                'repo_url' => 'https://github.com/suryantarastephanus/kostprapatansenen',
                'thumbnail_path' => '/images/projects/kostprapatansenen/dashboard.png',
                'screenshots' => [
                    ['src' => '/images/projects/kostprapatansenen/landing.png', 'label' => 'Website Publik & Hero SEO', 'role' => 'Public'],
                    ['src' => '/images/projects/kostprapatansenen/dashboard.png', 'label' => 'Executive BI Dashboard', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/occupancy.png', 'label' => 'Heatmap Okupansi 24 Bulan', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/chat.png', 'label' => 'Live Chat WhatsApp & AI Bot', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/rooms.png', 'label' => 'Manajemen Unit Kamar', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/tenants.png', 'label' => 'Manajemen Penghuni Aktif', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/finance.png', 'label' => 'Keuangan & Buku Kas', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/operations.png', 'label' => 'Operasional & Kalender', 'role' => 'Admin'],
                    ['src' => '/images/projects/kostprapatansenen/articles.png', 'label' => 'CMS Artikel SEO', 'role' => 'Admin'],
                ],
                'status' => 'Live Production',
                'sort_order' => 2,
                'is_featured' => true,
            ],
            [
                'slug' => 'lansiacare',
                'title' => 'LansiaCare (Website & Aplikasi Mobile)',
                'subtitle' => 'Ekosistem Pemantauan Kesehatan Lansia & Caregiver Keluarga (Flutter Android + Laravel Portal)',
                'category' => 'Mobile & Web HealthTech',
                'pillars' => ['Vibe Coding', 'QA Engineering', 'Hosting Technology'],
                'description' => 'Ekosistem pemantauan kesehatan lansia yang terdiri dari aplikasi Android Flutter (numpad jumbo kontras tinggi, catat gula darah/tensi/berat badan, alarm makan 2 jam, protokol darurat SOS + WhatsApp, ekspor PDF) dan portal web Laravel untuk QR deep-link pairing serta distribusi APK.',
                'features' => [
                    'Antarmuka Lansia-Friendly dengan Numpad Jumbo & kontras tinggi untuk Gula Darah, Tensi, & Berat Badan',
                    'Jadwal Minum Obat harian & Alarm otomatis 2 jam sesudah makan',
                    'Protokol Darurat Gula Tinggi & Hipoglikemia (15-15) terhubung dengan WhatsApp keluarga',
                    'Dual-Role Architecture: Orang Tua (input) & Caregiver (pemantauan read-only real-time via Supabase & FCM)',
                    'QR Code & Web Deep-Link Pairing (/pair?code=...) antara Orang Tua dan Caregiver',
                    'Grafik Tren 7/14/30 hari & Ekspor Laporan PDF siap kontrol dokter',
                ],
                'tech_stack' => ['Flutter', 'Riverpod 3', 'Supabase', 'Firebase FCM', 'Laravel', 'React 19', 'Tailwind CSS v4', 'Docker'],
                'live_url' => 'https://lansiacare.umkaem.my.id/',
                'repo_url' => 'https://github.com/suryantarastephanus/lansiacare',
                'thumbnail_path' => '/images/projects/lansiacare/web_landing.png',
                'screenshots' => [
                    ['src' => '/images/projects/lansiacare/web_landing.png', 'label' => 'Website Portal LansiaCare', 'role' => 'Website'],
                    ['src' => '/images/projects/lansiacare/web_pair.png', 'label' => 'Portal QR Deep-Link Pairing', 'role' => 'Website'],
                    ['src' => '/images/projects/lansiacare/web_versions.png', 'label' => 'Riwayat Versi & Unduh APK', 'role' => 'Website'],
                    ['src' => '/images/projects/lansiacare/web_faq.png', 'label' => 'Halaman FAQ Bantuan', 'role' => 'Website'],
                    ['src' => '/images/projects/lansiacare/app_beranda.png', 'label' => 'Beranda Aplikasi Android', 'role' => 'Mobile App'],
                    ['src' => '/images/projects/lansiacare/app_catat.png', 'label' => 'Catat Kesehatan Cepat', 'role' => 'Mobile App'],
                    ['src' => '/images/projects/lansiacare/app_riwayat.png', 'label' => 'Riwayat, Grafik & Ekspor PDF', 'role' => 'Mobile App'],
                    ['src' => '/images/projects/lansiacare/app_atur.png', 'label' => 'Pengaturan Peran & Darurat', 'role' => 'Mobile App'],
                    ['src' => '/images/projects/lansiacare/app_caregiver.png', 'label' => 'Pemantauan Keluarga (Caregiver)', 'role' => 'Mobile App'],
                ],
                'status' => 'Live Production',
                'sort_order' => 3,
                'is_featured' => true,
            ],
            [
                'slug' => 'sips',
                'title' => 'SIPS — Sistem Informasi Pembayaran Sekolah',
                'subtitle' => 'Platform SaaS Multi-Tenant Administrasi & Pembayaran SPP Sekolah (Laravel 13 + Inertia v3 + React 19)',
                'category' => 'EdTech SaaS',
                'pillars' => ['Vibe Coding', 'QA Engineering', 'Hosting Technology'],
                'description' => 'Platform SaaS multi-tenant pengelolaan SPP dan administrasi keuangan sekolah dengan 4 level hak akses (SaaS Owner, Super Admin Sekolah, Administratif TU, dan Viewer Yayasan), mendukung pembayaran cicilan, potongan yatim, Bulk Upload Excel staging, cetak Buku SPP & Kuitansi PDF, serta Visual Audit Log.',
                'features' => [
                    'Arsitektur Multi-Tenant SaaS dengan isolasi data per sekolah (id_sekolah) dan 4 role RBAC',
                    'Pencatatan SPP Bulanan, Cicilan Fleksibel, Potongan Yatim, & Buku SPP Individu',
                    'Bulk Upload Pembayaran SPP & Data Siswa berbasis Excel (PhpSpreadsheet) dengan tahap Preview/Staging',
                    'Ekspor Laporan Kas, Rekap Kelas, Tunggakan, & Yatim dalam format PDF (DomPDF) dan Excel',
                    'Otomatisasi Generate Tagihan Tahun Ajaran & Kenaikan Kelas Massal',
                    'Visual Audit Log untuk transparansi seluruh perubahan data keuangan',
                ],
                'tech_stack' => ['Laravel 13', 'Inertia.js v3', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'MySQL', 'DomPDF', 'PhpSpreadsheet'],
                'live_url' => null,
                'repo_url' => 'https://github.com/suryantarastephanus/sekolah',
                'thumbnail_path' => '/images/projects/sips/admin_dashboard.png',
                'screenshots' => [
                    ['src' => '/images/projects/sips/login.png', 'label' => 'Portal Login SIPS', 'role' => 'Auth'],
                    ['src' => '/images/projects/sips/saas_dashboard.png', 'label' => 'SaaS Owner Dashboard', 'role' => 'SaaS Owner'],
                    ['src' => '/images/projects/sips/saas_sekolah.png', 'label' => 'Manajemen Tenant Sekolah', 'role' => 'SaaS Owner'],
                    ['src' => '/images/projects/sips/admin_dashboard.png', 'label' => 'Dashboard Eksekutif Sekolah', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/sips/admin_pembayaran.png', 'label' => 'Pembayaran SPP & Cicilan', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/sips/admin_buku_spp.png', 'label' => 'Buku SPP & Kuitansi PDF', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/sips/admin_pembayaran_bulk.png', 'label' => 'Bulk Upload Pembayaran Excel', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/sips/admin_laporan.png', 'label' => 'Laporan Keuangan PDF & Excel', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/sips/admin_logs.png', 'label' => 'Visual Audit Log', 'role' => 'Super Admin'],
                    ['src' => '/images/projects/sips/viewer_dashboard.png', 'label' => 'Dashboard Yayasan (Read-Only)', 'role' => 'Viewer'],
                ],
                'status' => 'Production Ready',
                'sort_order' => 4,
                'is_featured' => true,
            ],
            [
                'slug' => 'dgs-pipeline',
                'title' => 'Internal Ticketing System (DGS Support Monitor)',
                'subtitle' => 'Sistem Ticketing Internal Berbasis WhatsApp Group Monitor, SLA Tracking, Telegram Mini App & Operations Console',
                'category' => 'Internal Ticketing & Ops',
                'pillars' => ['Vibe Coding', 'QA Engineering', 'Hosting Technology'],
                'description' => 'Sistem ticketing internal (v2.1.4) yang menangkap laporan dari grup WhatsApp secara otomatis dengan penomoran harian per proyek (#BDK26120401), pelacakan SLA (1st Reply & Start → Closed, P50 Median), Telegram Mini App untuk tim support, Broadcast Center, serta Operations Console.',
                'features' => [
                    'WhatsApp Support Ticket Monitor dengan penomoran otomatis per proyek (#BDK26120401)',
                    'Alur status lengkap (OPEN, PENDING, ESCALATED, CLOSED, CANCELLED) & modal detail 3-zona',
                    'Analitik SLA Real-time (Today Avg, MTD Avg, All-Time Avg, P50 Median, Min–Max)',
                    'Telegram Mini App (/mini-app/support-tickets) untuk respons & eskalasi tiket dari ponsel',
                    'Broadcast Center grup WhatsApp berbasis kategori & template pesan',
                    'Hybrid SQLite + Neon PostgreSQL dengan sinkronisasi atomik & container EasyPanel Docker',
                ],
                'tech_stack' => ['Python', 'Flask', 'Waitress', 'Telegram Bot API', 'Neon PostgreSQL', 'Docker', 'EasyPanel', 'Pytest'],
                'live_url' => 'https://1st-dgs-tele-bot.nbpypt.easypanel.host/',
                'repo_url' => 'https://github.com/suryantarastephanus/bot-tele-phyton',
                'thumbnail_path' => '/images/projects/dgs-pipeline/admin_tickets.png',
                'screenshots' => [
                    ['src' => '/images/projects/dgs-pipeline/login.png', 'label' => 'Portal Login Operations Console', 'role' => 'Public'],
                    ['src' => '/images/projects/dgs-pipeline/admin_tickets.png', 'label' => 'WhatsApp Support Ticket Monitor', 'role' => 'Admin'],
                    ['src' => '/images/projects/dgs-pipeline/mini_app_tickets.png', 'label' => 'Telegram Mini App Support Tickets', 'role' => 'Mini App'],
                    ['src' => '/images/projects/dgs-pipeline/admin_broadcast.png', 'label' => 'Broadcast Center WhatsApp', 'role' => 'Admin'],
                    ['src' => '/images/projects/dgs-pipeline/admin_analytics.png', 'label' => 'Activity Analytics & Leaderboard', 'role' => 'Admin'],
                    ['src' => '/images/projects/dgs-pipeline/admin_monitoring.png', 'label' => 'Server Health Monitoring', 'role' => 'Admin'],
                    ['src' => '/images/projects/dgs-pipeline/admin_users.png', 'label' => 'Manajemen User & RBAC', 'role' => 'Admin'],
                ],
                'status' => 'Live Internal',
                'sort_order' => 5,
                'is_featured' => true,
            ],
            [
                'slug' => 'ark-consults',
                'title' => 'ARK Consults — Company Profile',
                'subtitle' => 'Website Company Profile Firma Konsultan Manajemen (Full Vibe Coding)',
                'category' => 'Company Profile',
                'pillars' => ['Vibe Coding', 'Hosting Technology'],
                'description' => 'Website company profile modern untuk firma konsultan manajemen ARK Consults (Jakarta) yang dibangun sepenuhnya dengan pendekatan Full Vibe Coding. Menampilkan 7 halaman terstruktur (Home, About, Services, Industries, Life Cycle, Use Cases, Contact), katalog 12 layanan konsultasi, cakupan 14+ sektor industri, studi kasus nyata, serta integrasi EmailJS, reCAPTCHA, dan Google Analytics 4.',
                'features' => [
                    'Desain editorial bertema Navy & Gold dengan tipografi Cormorant Garamond & Inter',
                    '7 halaman multi-rute lengkap: Home, About, Services, Industries, Life Cycle, Use Cases, & Contact',
                    'Katalog interaktif 12 layanan konsultasi manajemen (Strategy, Digital Transformation, SS0T, Tax, hingga Fund Management)',
                    'Showcase 14+ sektor industri & studi kasus nyata (Telecommunication, Energy Utility, Agribusiness)',
                    'Integrasi formulir kontak EmailJS, proteksi reCAPTCHA, Google Analytics 4, & SEO JSON-LD',
                    'Deployment produksi dengan security headers ketat (HSTS, X-Frame-Options: DENY, Content Security Policy)',
                ],
                'tech_stack' => ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide Icons', 'EmailJS', 'GA4', 'Hostinger'],
                'live_url' => 'https://arkconsults.com/',
                'repo_url' => null,
                'thumbnail_path' => '/images/projects/arkconsults/landing.png',
                'screenshots' => [
                    ['src' => '/images/projects/arkconsults/landing.png', 'label' => 'Homepage & Hero Section', 'role' => 'Public'],
                    ['src' => '/images/projects/arkconsults/about.png', 'label' => 'About Us & Vision Mission', 'role' => 'Public'],
                    ['src' => '/images/projects/arkconsults/services.png', 'label' => 'Katalog 12 Layanan Konsultasi', 'role' => 'Public'],
                ],
                'status' => 'Live Production',
                'sort_order' => 6,
                'is_featured' => true,
            ],
        ];

        foreach ($projects as $data) {
            Project::updateOrCreate(['slug' => $data['slug']], $data);
        }

        $certificates = [
            [
                'title' => 'Full-Stack Laravel + Inertia & React Engineering',
                'issuer' => 'Production Systems Track',
                'issued_at' => '2026',
                'credential_url' => null,
                'image_path' => '/images/projects/waroeng-pos/tenant_admin_dashboard.png',
                'sort_order' => 1,
            ],
            [
                'title' => 'QA Engineering & Automated End-to-End Testing',
                'issuer' => 'Pest, Playwright & Multi-Role Audit',
                'issued_at' => '2026',
                'credential_url' => null,
                'image_path' => '/images/projects/sips/admin_logs.png',
                'sort_order' => 2,
            ],
            [
                'title' => 'Cloud VPS, Docker & PostgreSQL Infrastructure',
                'issuer' => 'EasyPanel, Nginx & Neon Serverless',
                'issued_at' => '2026',
                'credential_url' => null,
                'image_path' => '/images/projects/dgs-pipeline/admin_monitoring.png',
                'sort_order' => 3,
            ],
        ];

        foreach ($certificates as $cert) {
            Certificate::updateOrCreate(['title' => $cert['title']], $cert);
        }

        if (PortfolioComment::query()->count() === 0) {
            PortfolioComment::create([
                'author_name' => 'Stanley (Teten)',
                'message' => 'Selamat datang di portofolio saya! Silakan jelajahi detail proyek, galeri screenshot multi-role, atau tinggalkan pesan di sini.',
                'is_pinned' => true,
                'is_approved' => true,
            ]);
        }
    }
}
