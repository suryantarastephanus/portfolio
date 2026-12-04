# 🎫 Project Dossier: Internal Ticketing System (DGS Support Monitor & Operations Console)

> **Sistem Ticketing Internal Berbasis WhatsApp Group Monitor, SLA Tracking, Telegram Mini App & Operations Console (Python + Flask + Neon PostgreSQL)**

---

## 📌 Project Overview

| Informasi | Detail |
|---|---|
| **Nama Proyek** | Internal Ticketing System — DGS Support Monitor & Operations Console |
| **Kategori** | **Internal Ticketing System** & Operations Automation |
| **URL Produksi** | [https://1st-dgs-tele-bot.nbpypt.easypanel.host/](https://1st-dgs-tele-bot.nbpypt.easypanel.host/) |
| **Telegram Mini App** | `https://1st-dgs-tele-bot.nbpypt.easypanel.host/mini-app/support-tickets` |
| **Repositori Git** | [github.com/suryantarastephanus/bot-tele-phyton](https://github.com/suryantarastephanus/bot-tele-phyton.git) |
| **Versi Aktif** | **v2.1.4** |
| **Pilar Portofolio** | **Vibe Coding** · **QA Engineering** · **Hosting Technology** |
| **Status** | 🟢 Live Internal Production (EasyPanel) |

---

## 👥 Arsitektur Multi-Platform & Hak Akses

Sistem ticketing internal ini mengintegrasikan **WhatsApp Group Monitoring**, **Web Admin Console (`/admin`)**, **Telegram Mini App**, dan **Telegram Bot** dalam satu platform terpadu dengan kontrol akses berbasis peran (*RBAC*):

| Platform / Role | Cakupan Akses & Wewenang |
|---|---|
| **Support Ticket Monitor (`/admin#tickets`)** | Pemantauan tiket bantuan grup WhatsApp secara real-time, penomoran otomatis per proyek (`#BDK26120401`), pelacakan status (`OPEN`, `PENDING`, `ESCALATED`, `CLOSED`, `CANCELLED`), analitik SLA (*1st Reply*, *Start → Closed*, *P50 Median*), serta manajemen *Groups & Alias* dengan *Project Code*. |
| **Support Ticket Mini App** | Antarmuka mobile di dalam Telegram untuk tim support memantau tiket masuk, melihat detail SLA & riwayat percakapan, serta mengeksekusi aksi (*Close*, *Pending*, *Reopen*, *Escalate*, *Cancel*) langsung dari ponsel. |
| **Admin Web Console (`/admin`)** | Manajemen pengguna Web & Telegram (`#users`, `#telegram`), **Broadcast Center** grup WhatsApp (`#broadcast`), **Server Health Monitoring** (`#monitoring`), **Activity Analytics** (`#analytics`), serta katalog pipeline (`#pipelines`). |
| **Operator & Bot (`@dgs_q_bot`)** | Portal operasional & bot Telegram untuk eksekusi job/pipeline pendukung per proyek (Sinde, Sunco, Greenfields, Kino) serta notifikasi tiket baru real-time. |

---

## 💻 Tech Stack & Arsitektur

- **Backend & Web Server**: Python, Flask (`>=3.0.0`), Waitress (`>=3.0.0`), `ProxyFix` untuk reverse proxy EasyPanel.
- **Telegram & Automation**: `python-telegram-bot[job-queue] >= 21.0`, `PyYAML`, integrasi workflow n8n & WhatsApp Group webhook.
- **ETL & Data Sync**: `PyMySQL`, `psycopg2-binary` (Neon PostgreSQL), `gspread` & `google-auth` (sinkronisasi Google Sheets), `openpyxl` (generasi file Excel).
- **Database**: Hybrid **SQLite** (akses & antrian lokal dengan atomic transaction lock) + **Neon PostgreSQL** (persistensi user lintas redeploy & data Support Tickets).
- **Frontend**: Vanilla HTML/CSS/JS (*Framed Sheet UI*, native `<dialog closedby="any">`, multi-tab Admin Console, Telegram Mini App).
- **Testing & Hosting**: `pytest >= 8.0.0`, Docker (`Dockerfile`), EasyPanel Cloud Hosting.

---

## 🚀 Peran & Kontribusi Utama

### 1. ⚡ Vibe Coding (Internal Ticketing System & Operations Automation)
- **WhatsApp Support Ticket Monitor (v1 → v2.1.4)**: Sistem ticketing internal terpusat yang menangkap laporan dari grup WhatsApp dengan penomoran harian per proyek (`#BDK26120401`), alur status lengkap (`OPEN / PENDING / ESCALATED / CLOSED / CANCELLED`), modal detail `<dialog>` 3-zona, serta analitik SLA (`Today Avg`, `MTD Avg`, `All-Time Avg`, `P50 Median`, `Min–Max`).
- **Telegram Mini App Support Tickets**: Portal mobile ringan (`/mini-app/support-tickets`) agar tim support dapat merespons, menutup, atau mengeskalasi tiket langsung dari Telegram.
- **Broadcast Center**: Konsol pengiriman pengumuman massal ke grup WhatsApp berdasarkan kategori dan template pesan.
- **Analytics, Monitoring & Pipeline Automation**: Leaderboard aktivitas tim, pemantauan kesehatan server, serta integrasi eksekusi pipeline ETL pendukung ke Google Sheets & Excel.

### 2. 🔍 QA Engineering (Reliabilitas, Concurrency & Regression Testing)
- **Automated Test Suite (`pytest`)**: Pengujian unit & integrasi untuk access control, pipeline runner concurrency lock, dan service tiket.
- **Cold-Start & Sync Resilience**: Verifikasi koneksi Neon PostgreSQL (`connect_timeout=8` + retry), anti-cache header (`Cache-Control: no-store`), dan sinkronisasi atomik SQLite ↔ Neon lintas redeploy.
- **SLA & UI Edge-Case Verification**: Audit perhitungan durasi tiket (mengecualikan tiket `CANCELLED`) dan validasi modal detail `<dialog>` responsif.

### 3. 🌐 Hosting Technology & DevOps
- **EasyPanel & Docker Deployment**: Containerisasi penuh (`Dockerfile`) aplikasi Flask + Waitress + Telegram Bot polling dalam satu layanan terkelola di `1st-dgs-tele-bot.nbpypt.easypanel.host`.
- **Zero-Downtime Persistence**: Persistensi konfigurasi user dan tiket ke Neon PostgreSQL sehingga redeploy container tidak menghapus data akses.

---

## 📸 Galeri Screenshot Hasil Capture

Semua screenshot telah di-capture pada resolusi `1440×900 @1.5x` dan disimpan di:
- **Dokumentasi**: `docs/projects/dgs-pipeline/screenshots/`
- **Aset Publik Portofolio**: `public/images/projects/dgs-pipeline/`

### 1. Portal Login DGS Pipeline
![Login DGS Pipeline](screenshots/00_login.png)
*Halaman login Operations Console (`https://1st-dgs-tele-bot.nbpypt.easypanel.host/login`) dengan info versi `v2.1.4`.*

---

### 2. Support Ticket Monitor (`/admin#tickets`)
![Support Tickets Monitor](screenshots/02_admin_tickets.png)
*Pusat pemantauan tiket bantuan grup WhatsApp lengkap dengan metrik SLA, filter KPI, dan auto-refresh.*

---

### 3. Telegram Mini App — Support Tickets
![Mini App Support Tickets](screenshots/03_mini_app_tickets.png)
*Tampilan Telegram Mini App (`/mini-app/support-tickets`) untuk memantau dan menindaklanjuti tiket langsung dari Telegram.*

---

### 4. Broadcast Center (`/admin#broadcast`)
![Broadcast Center](screenshots/02_admin_broadcast.png)
*Konsol pengelolaan kategori grup WhatsApp, template pesan, dan pengiriman broadcast.*

---

### 5. Activity Analytics (`/admin#analytics`)
![Activity Analytics](screenshots/02_admin_analytics.png)
*Statistik dan leaderboard aktivitas eksekusi pipeline di Web Console dan Telegram Bot.*

---

### 6. Server Health Monitoring (`/admin#monitoring`)
![Server Monitoring](screenshots/02_admin_monitoring.png)
*Pemantauan kesehatan server, status proses, dan konektivitas layanan internal.*

---

### 7. Manajemen Pipeline & Akses Pengguna (`/admin#users`, `#telegram`)
![Manajemen Users](screenshots/02_admin_users.png)
*Pengelolaan akun Web Console, akun Telegram (`@dgs_q_bot`), dan hak akses per proyek.*

---

## 📂 Daftar File Screenshot yang Tersedia

| File | Resolusi | Keterangan |
|---|---|---|
| `00_login.png` | 1440×900 (@1.5x) | Halaman Login Operations Console (Live Production) |
| `01_operations_console.png` | 1440×900 (@1.5x) | Admin Web Console Utama |
| `02_admin_users.png` | 1440×900 (@1.5x) | Manajemen User Web & RBAC |
| `02_admin_pipelines.png` | 1440×900 (@1.5x) | Katalog & Konfigurasi Pipeline ETL |
| `02_admin_telegram.png` | 1440×900 (@1.5x) | Manajemen Akses User Telegram Bot |
| `02_admin_tickets.png` | 1440×900 (@1.5x) | WhatsApp Support Ticket Monitor & SLA |
| `02_admin_broadcast.png` | 1440×900 (@1.5x) | Konsol Broadcast WhatsApp Group |
| `02_admin_monitoring.png` | 1440×900 (@1.5x) | Server Health Monitoring |
| `02_admin_analytics.png` | 1440×900 (@1.5x) | Analytics & Activity Leaderboard |
| `03_mini_app_tickets.png` | 1440×900 (@1.5x) | Telegram Mini App Support Tickets (Live Production) |
