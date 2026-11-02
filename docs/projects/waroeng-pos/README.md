# 🛒 Project Dossier: Waroeng POS & Mini-ERP SaaS

> **Sistem Kasir Sub-100ms & Mini-ERP Presisi Tinggi untuk Jaringan Minimarket Indonesia (Multi-Tenant SaaS Platform)**

---

## 📌 Project Overview

| Informasi | Detail |
|---|---|
| **Nama Proyek** | Waroeng POS & Mini-ERP SaaS |
| **URL Produksi** | [https://waroeng.umkaem.my.id/](https://waroeng.umkaem.my.id/) |
| **Login Portal** | `https://waroeng.umkaem.my.id/login` |
| **Repositori Git** | [github.com/suryantarastephanus/kasir](https://github.com/suryantarastephanus/kasir.git) |
| **Pilar Portofolio** | **Vibe Coding** · **QA Engineering** · **Hosting Technology** |
| **Status** | 🟢 Live & Beroperasi di Produksi |

---

## 👥 Matriks Hak Akses 4 Role (Multi-Role Architecture)

Sistem ini dirancang dengan isolasi hak akses ketat berbasis peran (*Role-Based Access Control*) dan otorisasi PIN bertingkat:

| Role | Akun Login | PIN Otorisasi | Cakupan Fitur & Wewenang |
|---|---|---|---|
| **Super Admin** | `superadmin@waroeng.com` | `0000` | Pengelolaan platform SaaS multi-tenant, pendaftaran toko baru, alokasi paket langganan (Basic, Pro, Enterprise), toggle fitur modular (`feature:key` middleware), dan penyamaran login (*impersonation*). |
| **Tenant Admin (Owner)** | `admin@waroeng.com` | `9999` | Akses penuh operasional toko: Dashboard intelijen toko (FIFO HPP), pengaturan toko, shift kasir, master produk & barcode, multi-UOM, multi-harga (Retail/Grosir), purchasing & hutang supplier, payroll HRD, buku kas, dan universal security audit trail. |
| **Supervisor Toko** | `spv@waroeng.com` | `8888` | Otorisasi void struk/barang kasir, persetujuan diskon manual/kupon, otorisasi transaksi di bawah HPP modal, pembukaan shift darurat, dan bypass batas kredit kasbon pelanggan. |
| **Kasir Utama (Pagi)** | `kasir@waroeng.com` | `1234` | Terminal POS penjualan berkecepatan sub-100ms, input barcode/kamera scanner, terima pembayaran Tunai/QRIS dinamis/Kasbon, buka laci kasir otomatis (F8), cetak struk thermal ESC/POS, dan tutup shift (*Blind Close reconciliation*). |

---

## 💻 Tech Stack & Arsitektur

- **Frontend**: React 19, Inertia.js v3, TypeScript, Tailwind CSS v4, Radix UI Primitives, Lucide Icons, *Terminal Precision Design System*.
- **Backend**: Laravel (PHP 8.4), Wayfinder typed routing, Fortify authentication, Passkeys (WebAuthn).
- **Hardware & Peripherals**: ESC/POS Thermal Printer (Direct Network Port 9100 / Web Print), Cash Drawer RJ11 trigger, USB/Camera Barcode Scanner, Dual-Screen Customer Facing Display.
- **Database**: PostgreSQL (Relational schema berkecepatan tinggi dengan isolasi multi-tenant).
- **Keamanan**: Cloudflare Turnstile Captcha dengan bot-audit bypass header, HMAC request validation, Immutable Audit Log.
- **DevOps & Hosting**: Cloud VPS deployment, Nginx reverse proxy, Cloudflare SSL/TLS, Docker Compose containerization.

---

## 🚀 Peran & Kontribusi Utama

### 1. ⚡ Vibe Coding (Full-Stack Architecture & High-Performance UI)
- **Engine Kasir Sub-100ms**: Membangun terminal POS desktop berkecepatan tinggi dengan navigasi full-keyboard (F1–F9 shortcuts), fast keys non-barcode (Es Batu, Gas Elpiji, Galon, Pulsa), dan real-time item lookup.
- **Multi-UOM & Multi-Tier Pricing**: Sistem konversi satuan bertingkat (Pcs $\rightarrow$ Bungkus $\rightarrow$ Renceng $\rightarrow$ Dus/Karton) dengan saklar instan harga Retail vs Harga Trader/Grosir.
- **Dynamic QRIS & Payment**: Integrasi pembayaran QRIS Dinamis (CRC16 kalkulasi otomatis), kalkulator pecahan uang masuk, dan perhitungan kembalian instan.
- **Dual-Screen Customer Display**: Manajemen iklan promosi, banner diskon, dan keranjang belanja interaktif yang tampil di monitor kedua menghadap pelanggan.
- **Dashboard Intelijen Toko**: Business Intelligence otomatis menampilkan omset, laba kotor real-time FIFO HPP, jam sibuk transaksi, dan deteksi peluang *product bundling*.

### 2. 🔍 QA Engineering (Pengujian Menyeluruh Semua Fitur)
- **POS Stress & Edge Case Testing**: Pengujian transaksi kasir intensif—skenario ribuan SKU, barcode ganda, pemutusan koneksi saat cetak struk, dan proteksi transaksi minus/di bawah modal HPP.
- **Shift & Cash Reconciliation Testing**: Verifikasi siklus shift kasir mulai dari modal awal, mutasi kas tengah shift, hingga prosedur *Blind Closing* (kasir input uang fisik tanpa melihat sistem untuk mencegah kecurangan selisih kas).
- **Security & Authorization Audit**: Pengujian otorisasi PIN Supervisor saat void barang dan bypass kasbon pelanggan. Verifikasi *Universal Security Audit Trail* yang mencatat seluruh aksi sensitif secara permanen.
- **Multi-Tenant Isolation Testing**: Memastikan tenant toko A tidak dapat membaca atau mengakses data toko B, termasuk pengetesan middleware `feature:key` untuk aktivasi modul sesuai paket langganan.
- **Turnstile Captcha Verification**: Pengujian integritas validasi bot Cloudflare Turnstile pada portal login.

### 3. 🌐 Hosting Technology & DevOps
- **High-Performance VPS Hosting**: Setup dan konfigurasi server cloud Linux dengan Nginx reverse proxy berkecepatan tinggi dan caching header optimal.
- **PostgreSQL Database Tuning**: Optimasi index database pada tabel transaksi, barcode produk, dan shift logs untuk menjamin pencarian barcode tetap di bawah 100 milidetik.
- **Domain & SSL/TLS Infrastructure**: Konfigurasi DNS di Cloudflare, SSL wildcards, serta pengaturan Permissions-Policy kamera untuk barcode scanner di browser.

---

## 📸 Galeri Screenshot Hasil Capture

Semua screenshot telah diekstrak dan disimpan dalam resolusi tinggi di:
- **Dokumentasi**: `docs/projects/waroeng-pos/screenshots/`
- **Aset Publik Portofolio**: `public/images/projects/waroeng-pos/`

### 1. Website Publik (Landing Page)
![Landing Page Waroeng](screenshots/00_landing_hero.png)
*Landing page modern yang menonjolkan keunggulan sistem kasir sub-100ms berstandar ritel minimarket.*

---

### 2. Terminal Kasir POS (Terminal Precision Interface)
![Terminal POS Kasir](screenshots/02_tenant_admin_01_pos.png)
*Antarmuka kasir presisi tinggi: Fast keys, barcode scanner, multi-satuan, kalkulator uang masuk, dan F1–F9 shortcuts.*

---

### 3. Dashboard Intelijen Toko (Owner / Tenant Admin)
![Dashboard Intelijen Toko](screenshots/02_tenant_admin_dashboard.png)
*Executive Decision Intelligence: Omset harian, laba kotor FIFO real-time, jam sibuk, rekomendasi bundling, dan piutang kasbon.*

---

### 4. SaaS Super Admin Portal
![SaaS Super Admin](screenshots/01_superadmin_dashboard.png)
*Pusat kendali multi-tenant: Manajemen toko aktif, paket langganan (Basic/Pro/Enterprise), katalog fitur modular, dan impersonation.*

---

### 5. Universal Security Audit Trail
![Audit Trail Keamanan](screenshots/02_tenant_admin_08_activity-logs.png)
*Pencatatan permanen aksi sensitif: Blind close kasir, otorisasi supervisor void barang, dan override limit kasbon.*

---

### 6. Promosi Layar Pelanggan (Dual-Screen Display)
![Promosi Layar Kasir](screenshots/02_tenant_admin_04_promotions.png)
*Pengelolaan banner promosi, diskon, dan ucapan selamat datang yang tayang di monitor kedua menghadap pembeli.*

---

### 7. Buku Kas & Keuangan Toko
![Buku Kas Toko](screenshots/02_tenant_admin_05_cash-flows.png)
*Pencatatan arus kas masuk/keluar harian, mutasi rekening, dan rekapitulasi laba rugi.*

---

### 8. Laporan Shift & Rekonsiliasi Blind Close
![Laporan Shift](screenshots/02_tenant_admin_03_shifts.png)
*Audit shift kasir dengan pencatatan modal awal, total penjualan, dan verifikasi fisik uang kasir.*

---

## 📂 Daftar File Screenshot yang Tersedia

| File | Resolusi | Keterangan |
|---|---|---|
| `00_landing_hero.png` | 1440×900 (@1.5x) | Hero Section Landing Page |
| `00_landing_full.png` | Full Page | Tampilan Penuh Halaman Depan |
| `01_superadmin_dashboard.png` | 1440×900 | Dashboard Super Admin SaaS |
| `01_superadmin_01_tenants.png` | 1440×900 | Kelola Tenant & Toko Terdaftar |
| `01_superadmin_02_plans.png` | 1440×900 | Matriks Paket & Fitur Langganan |
| `02_tenant_admin_dashboard.png` | 1440×900 | Dashboard Intelijen Owner Toko |
| `02_tenant_admin_01_pos.png` | 1440×900 | Terminal Kasir POS Utama |
| `02_tenant_admin_03_shifts.png` | 1440×900 | Laporan Shift Kasir & Blind Close |
| `02_tenant_admin_04_promotions.png` | 1440×900 | Layar Display Promo Pelanggan |
| `02_tenant_admin_05_cash-flows.png` | 1440×900 | Buku Kas Toko & Mutasi |
| `02_tenant_admin_08_activity-logs.png` | 1440×900 | Audit Trail & Supervisor Override |
| `03_supervisor_dashboard.png` | 1440×900 | Dashboard Supervisor Toko |
| `04_kasir_pos_terminal.png` | 1440×900 | Terminal POS Operasional Kasir |

