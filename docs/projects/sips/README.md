# 🎓 Project Dossier: SIPS (Sistem Informasi Pembayaran Sekolah)

> **Platform SaaS Multi-Tenant Administrasi & Pembayaran SPP Sekolah Berbasis Laravel 13 + Inertia.js v3 + React 19**

---

## 📌 Project Overview

| Informasi | Detail |
|---|---|
| **Nama Proyek** | SIPS — Sistem Informasi Pembayaran Sekolah |
| **Repositori Git** | [github.com/suryantarastephanus/sekolah](https://github.com/suryantarastephanus/sekolah.git) |
| **Pilar Portofolio** | **Vibe Coding** · **QA Engineering** · **Hosting Technology** |
| **Arsitektur** | Multi-Tenant SaaS (Isolasi Data per Sekolah `id_sekolah`) |
| **Status** | 🟢 Production-Ready (Docker, EasyPanel, & Shared Hosting) |

---

## 👥 Matriks Hak Akses 4 Role (Multi-Role Architecture)

Sistem ini menerapkan kontrol akses berbasis peran (*Role-Based Access Control*) melalui middleware `role:...` dengan isolasi data per sekolah:

| Role | Scope & Akses | Cakupan Fitur & Wewenang |
|---|---|---|
| **SaaS Owner (`saas_owner`)** | Global Platform (`/saas/*`) | Dashboard agregat platform SaaS, pendaftaran dan pengelolaan tenant sekolah (`/saas/sekolah`), serta pemantauan status operasional seluruh sekolah. |
| **Super Admin (`super_admin`)** | Penuh per Sekolah (`/admin/*`) | Executive summary dashboard, seluruh operasional siswa & pembayaran, pengaturan profil/logo sekolah, master data kelas & komponen biaya, tarif tagihan, tahun ajaran & generate tagihan massal, kenaikan kelas massal, manajemen pengguna staf, dan **Visual Audit Log**. |
| **Administratif (`administratif`)** | Operasional TU & Kasir | Pengelolaan data siswa (termasuk import/export Excel), pencatatan pembayaran SPP & cicilan, potongan yatim, **Bulk Upload Pembayaran SPP** (staging & commit), pencarian Buku SPP, cetak kuitansi PDF, serta akses laporan keuangan. |
| **Viewer (`viewer`)** | Read-Only (Yayasan / Pengawas) | Akses lihat (*read-only*) ke Executive Dashboard sekolah, Laporan & Rekapitulasi Keuangan (Kas, Rekap Kelas, Tunggakan, Yatim dalam format PDF/Excel), Buku SPP individu, serta Buku Panduan PDF. |

---

## 💻 Tech Stack & Arsitektur

- **Frontend**: React 19 (`^19.2.0`), Inertia.js v3 (`^3.0.0`), TypeScript, Tailwind CSS v4, Radix UI Primitives, Lucide Icons, Sonner Toast.
- **Backend**: Laravel 13 (`^13.17`, PHP 8.3+), Laravel Fortify, Laravel Passkeys (`@laravel/passkeys`), Wayfinder typed routing (`@laravel/vite-plugin-wayfinder`).
- **Pelaporan & Dokumen**: `barryvdh/laravel-dompdf` (cetak Kartu/Buku SPP PDF, Kuitansi Pembayaran PDF, Laporan Kas/Rekap Kelas/Tunggakan/Yatim PDF, Buku Panduan PDF) & `phpoffice/phpspreadsheet` (template, import massal siswa/pembayaran, export Excel).
- **Database & Quality Assurance**: MySQL (`db_sips`), Pest v5 (`pestphp/pest`), Larastan (`larastan/larastan`), Laravel Pint.
- **DevOps & Hosting**: Docker (`Dockerfile`, `docker-compose.yml`), `deploy.sh`, panduan deployment EasyPanel & Shared Hosting.

---

## 🚀 Peran & Kontribusi Utama

### 1. ⚡ Vibe Coding (Full-Stack SaaS & Financial Workflow)
- **Executive School Dashboard**: Ringkasan pemasukan kas, tunggakan, rekap per kelas, dan status pembayaran real-time untuk Kepala Sekolah maupun Yayasan.
- **Pembayaran SPP, Cicilan & Potongan Yatim**: Pencatatan pembayaran fleksibel (lunas maupun cicilan), pengelolaan potongan khusus siswa yatim, serta cetak **Buku SPP Individu** dan **Kuitansi PDF** instan.
- **Bulk Upload Staging & Commit**: Impor massal data siswa dan transaksi pembayaran SPP dari Excel (`phpoffice/phpspreadsheet`) dengan tahap *preview/staging* sebelum commit ke database.
- **Siklus Tahun Ajaran & Kenaikan Kelas Massal**: Otomatisasi generate tagihan tahun ajaran baru dan transisi kenaikan kelas siswa secara massal.
- **Visual Audit Log**: Pencatatan riwayat perubahan sensitif di level sekolah (`/admin/logs`) untuk transparansi keuangan.

### 2. 🔍 QA Engineering (Multi-Role Isolation & Financial Accuracy)
- **RBAC & Multi-Tenant Isolation Testing**: Pengujian pembatasan akses rute untuk 4 role (`saas_owner`, `super_admin`, `administratif`, `viewer`) serta isolasi data antar sekolah (`id_sekolah`).
- **Static Analysis & Automated Testing**: Validasi tipe dan logika dengan **Larastan (PHPStan)**, **Laravel Pint**, **TypeScript (`tsc --noEmit`)**, dan suite **Pest v5**.
- **Export & Import Edge-Case Testing**: Verifikasi konsistensi angka antara tampilan UI, file Excel, dan dokumen PDF (Kas, Tunggakan, Rekap Kelas, Kuitansi).

### 3. 🌐 Hosting Technology & DevOps
- **Multi-Environment Deployment**: Dukungan penuh deployment berbasis container (**Docker + EasyPanel**) maupun **VPS / Shared Hosting** (`deploy.sh`, `.env.production.example`).
- **Asset Bundling & Optimization**: Konfigurasi Vite + Inertia v3 + Wayfinder untuk build produksi yang ringan dan cepat.

---

## 📸 Galeri Screenshot Hasil Capture

Semua screenshot telah di-capture dari aplikasi lokal dengan resolusi tinggi (`1440×900 @1.5x`) dan disimpan di:
- **Dokumentasi**: `docs/projects/sips/screenshots/`
- **Aset Publik Portofolio**: `public/images/projects/sips/`

### 1. Portal Login SIPS
![Login SIPS](screenshots/00_login.png)
*Halaman login bersih dengan autentikasi username & kata sandi.*

---

### 2. SaaS Owner Dashboard & Manajemen Sekolah
![SaaS Dashboard](screenshots/01_saas_dashboard.png)
*Pusat kendali Master Admin (`saas_owner`) untuk memantau seluruh tenant sekolah.*

---

### 3. Dashboard Sekolah (`super_admin`)
![Admin Dashboard](screenshots/02_admin_dashboard.png)
*Ringkasan eksekutif keuangan SPP, pemasukan, dan statistik sekolah.*

---

### 4. Operasional Pembayaran SPP & Buku SPP
![Pembayaran SPP](screenshots/02_admin_pembayaran.png)
*Antarmuka pencatatan tagihan SPP bulanan, cicilan, potongan yatim, dan cetak kuitansi.*

---

### 5. Bulk Upload Pembayaran & Data Siswa
![Bulk Upload Pembayaran](screenshots/02_admin_pembayaran_bulk.png)
*Fitur impor massal pembayaran SPP berbasis Excel dengan pratinjau staging sebelum commit.*

---

### 6. Laporan Keuangan & Rekapitulasi (PDF / Excel)
![Laporan Keuangan](screenshots/02_admin_laporan.png)
*Pusat laporan kas, rekap per kelas, tunggakan, dan laporan yatim siap ekspor PDF maupun Excel.*

---

### 7. Visual Audit Log & Manajemen Pengguna
![Audit Log SIPS](screenshots/02_admin_logs.png)
*Jejak audit aktivitas sensitif untuk menjaga akuntabilitas administrasi keuangan sekolah.*

---

## 📂 Daftar File Screenshot yang Tersedia

| File | Resolusi | Keterangan |
|---|---|---|
| `00_login.png` | 1440×900 (@1.5x) | Halaman Login SIPS |
| `01_saas_dashboard.png` | 1440×900 (@1.5x) | Dashboard SaaS Owner |
| `01_saas_sekolah.png` | 1440×900 (@1.5x) | Manajemen Tenant Sekolah (`saas_owner`) |
| `02_admin_dashboard.png` | 1440×900 (@1.5x) | Dashboard Eksekutif Sekolah (`super_admin`) |
| `02_admin_pembayaran.png` | 1440×900 (@1.5x) | Catatan & Pembayaran SPP |
| `02_admin_buku_spp.png` | 1440×900 (@1.5x) | Pencarian & Buku SPP Individu |
| `02_admin_pembayaran_bulk.png` | 1440×900 (@1.5x) | Bulk Upload Pembayaran SPP |
| `02_admin_siswa.png` | 1440×900 (@1.5x) | Manajemen Data Siswa & Import Excel |
| `02_admin_laporan.png` | 1440×900 (@1.5x) | Laporan Keuangan (Kas, Tunggakan, Rekap) |
| `02_admin_master.png` | 1440×900 (@1.5x) | Master Data Kelas & Komponen Biaya |
| `02_admin_tarif.png` | 1440×900 (@1.5x) | Pengaturan Tarif Tagihan |
| `02_admin_tahun_ajaran.png` | 1440×900 (@1.5x) | Tahun Ajaran & Generate Tagihan |
| `02_admin_kenaikan.png` | 1440×900 (@1.5x) | Kenaikan Kelas Massal |
| `02_admin_users.png` | 1440×900 (@1.5x) | Manajemen Pengguna Staf |
| `02_admin_logs.png` | 1440×900 (@1.5x) | Visual Audit Log |
| `02_admin_setting.png` | 1440×900 (@1.5x) | Pengaturan Profil & Logo Sekolah |
| `03_administratif_dashboard.png` | 1440×900 (@1.5x) | Dashboard Role Administratif |
| `03_administratif_pembayaran.png` | 1440×900 (@1.5x) | Pembayaran SPP Role Administratif |
| `04_viewer_dashboard.png` | 1440×900 (@1.5x) | Dashboard Role Viewer (Read-Only) |
| `04_viewer_laporan.png` | 1440×900 (@1.5x) | Laporan Keuangan Role Viewer |
