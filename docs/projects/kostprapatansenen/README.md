# 🏢 Project Dossier: Kost Prapatan Senen

> **Sistem Manajemen Properti & Web Portal Kost Eksklusif (All-in-One Real Estate Platform)**

---

## 📌 Project Overview

| Informasi | Detail |
|---|---|
| **Nama Proyek** | Kost Prapatan Senen |
| **URL Produksi** | [https://kostprapatansenen.com/](https://kostprapatansenen.com/) |
| **Login Admin** | `https://kostprapatansenen.com/login` |
| **Repositori Git** | [github.com/suryantarastephanus/kostprapatansenen](https://github.com/suryantarastephanus/kostprapatansenen.git) |
| **Pilar Portofolio** | **Full-Stack Vibe Coding**, **QA Engineering**, **Hosting Technology**, **Tech Support** |
| **Status** | 🟢 Live & Beroperasi di Produksi |

---

## 💻 Tech Stack & Arsitektur

- **Frontend**: React 19, Inertia.js v3, TypeScript, Tailwind CSS v4, Radix UI Primitives, Lucide Icons, TipTap Rich Text Editor.
- **Backend**: Laravel (PHP 8.4), Wayfinder typed routing, Fortify authentication, Passkeys (WebAuthn).
- **Database**: PostgreSQL (Multi-table relational schema dengan backup otomatis).
- **Automation & Chatbot**: n8n Workflow Automation, WAHA (WhatsApp HTTP API), AI bot routing.
- **DevOps & Hosting**: Nixpacks containerization, Nginx reverse proxy, Cloudflare DNS & SSL/TLS, cron scheduler.

---

## 🚀 Peran & Kontribusi Utama

### 1. 🔍 QA Engineering (Quality Assurance)
- **End-to-End Tenant Lifecycle**: Merancang dan menguji skenario mulai dari calon penyewa browsing kamar, mengisi form leads, konversi sewa, onboarding check-in (catat kWh listrik awal), hingga checkout.
- **Webhook & Chat Integration Testing**: Memastikan stabilitas integrasi webhook WAHA → n8n → PostgreSQL agar pesan masuk tidak terduplikasi (*idempotency*) dan status *Human Override* berfungsi mulus saat admin mengambil alih chat.
- **Data Integrity & Security Testing**: Pengujian hak akses modul admin, enkripsi data KTP sensitif penghuni, serta proteksi captcha Cloudflare Turnstile pada form login.

### 2. ⚡ Vibe Coding (Modern Full-Stack Development)
- **Executive BI Dashboard**: Membangun visualisasi 4 pilar operasional (Okupansi 24 Bulan, Efisiensi Omset/RevPAR, Ketahanan Kas & Blu, Rasio Beban OER).
- **Interactive 24-Month Heatmap**: Matriks timeline interaktif tingkat keterisian tiap unit kamar (2025–2026) dengan filter komparatif tahunan.
- **WhatsApp Web-style Live Chat UI**: Antarmuka obrolan dua arah yang responsif, dilengkapi panel informasi calon penyewa, toggle bot vs admin, dan auto-polling.
- **Modul Operasional & Kalender**: Sistem logbook kejadian cepat, agenda kebersihan, dan pemeliharaan properti.

### 3. 🌐 Hosting Technology & DevOps
- **Server Deployment**: Setup deployment menggunakan Nixpacks / container di environment VPS cloud.
- **Domain & SSL**: Konfigurasi DNS record, SSL/TLS encryption via Cloudflare, dan Nginx optimization.
- **Database Architecture**: Perancangan skema PostgreSQL (`rooms`, `tenants`, `financial_records`, `leads`, `chats`, `messages`) dan skrip automasi cadangan database harian.

### 4. 🛠️ Tech Support & Maintenance
- **System Monitoring**: Memantau ketersediaan bot WAHA dan antrean eksekusi n8n secara berkala.
- **Troubleshooting**: Penanganan kendala sinkronisasi saldo bank / mutasi buku kas dan logbook insiden operasional kost.

---

## 📸 Galeri Screenshot Hasil Capture

Semua screenshot telah diekstrak dan disimpan dalam resolusi tinggi di:
- **Dokumentasi**: `docs/projects/kostprapatansenen/screenshots/`
- **Aset Publik Portofolio**: `public/images/projects/kostprapatansenen/`

### 1. Website Publik (Landing Page)
![Landing Page Hero](screenshots/01_landing_hero.png)
*Hero section website publik yang dioptimasi untuk Hyper-Local SEO Senen, Jakarta Pusat.*

---

### 2. Dashboard Eksekutif & Business Intelligence
![Dashboard Eksekutif](screenshots/04_dashboard.png)
*Sintesis strategis 4 pilar operasional: Hunian, Pendapatan, Likuiditas, dan Efisiensi Beban.*

---

### 3. Analisis Okupansi & Timeline 24 Bulan
![Okupansi Kamar](screenshots/06_occupancy.png)
*Matriks heatmap keterisian 4 unit kamar aktif selama siklus 2025–2026.*

---

### 4. Live Chat WhatsApp & Integrasi n8n
![Live Chat Admin](screenshots/11_chat.png)
*Sistem chat terpusat dengan monitoring bot AI, data leads, dan human handoff.*

---

### 5. Manajemen Unit Kamar
![Manajemen Kamar](screenshots/07_rooms.png)
*Inventarisasi kamar kost, tarif sewa, status keterisian, serta info ID meteran PLN.*

---

### 6. Manajemen Penghuni Aktif
![Manajemen Penghuni](screenshots/08_tenants.png)
*Pendataan profil penghuni, kontak darurat, akses kunci, dan dokumen identitas privat.*

---

### 7. Keuangan & Buku Kas Operasional
![Manajemen Keuangan](screenshots/09_finance.png)
*Buku kas operasional dan rekening tabungan Blu dengan rekap mutasi uang masuk/keluar.*

---

### 8. Operasional & Kalender Pemeliharaan
![Operasional & Kalender](screenshots/10_operations.png)
*Kalender agenda kebersihan, pemeliharaan fasilitas, dan logbook laporan kejadian cepat.*

---

## 📂 Daftar File Screenshot yang Tersedia

| File | Resolusi / Ukuran | Keterangan |
|---|---|---|
| `01_landing_hero.png` | 1440×900 (@1.5x) | Hero Section Website Publik |
| `01_landing_full.png` | Full Page (~1.9 MB) | Tampilan Penuh Halaman Depan |
| `02_login_page.png` | 1440×900 | Halaman Login Admin |
| `04_dashboard.png` | 1440×900 | Dashboard Eksekutif Utama |
| `06_occupancy.png` | 1440×900 | Analisis Okupansi & Heatmap 24 Bulan |
| `07_rooms.png` | 1440×900 | Manajemen Unit Kamar & PLN |
| `08_tenants.png` | 1440×900 | Manajemen Penghuni & KTP |
| `09_finance.png` | 1440×900 | Buku Kas & Saldo Tabungan |
| `10_operations.png` | 1440×900 | Kalender Tugas & Housekeeping |
| `11_chat.png` | 1440×900 | Live Chat WhatsApp + AI Bot Handover |
| `12_articles.png` | 1440×900 | CMS Artikel & Panduan SEO |
| `13_faqs.png` | 1440×900 | Manajemen Tanya Jawab Umum |
| `14_testimonials.png` | 1440×900 | Manajemen Ulasan & Testimoni |
| `15_users.png` | 1440×900 | Manajemen Hak Akses Pengguna |
