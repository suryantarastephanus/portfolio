# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Klien Bisnis & Owner (UMKM, Properti, Kesehatan, Pendidikan, Operasional)**: Mengevaluasi apakah sistem yang sudah berjalan di produksi (POS, properti, aplikasi lansia, pembayaran sekolah, ticketing) dapat menjawab kebutuhan bisnis mereka, lalu menghubungi untuk konsultasi atau kerja sama.
- **Technical Recruiter & Tech Lead**: Menilai kedalaman teknis arsitektur full-stack, ketelitian pengujian QA multi-role, serta kesiapan deployment & infrastruktur cloud.

## Product Purpose

Website portofolio resmi **Suryantara Stephanus (Teten.dev)** yang membuktikan kemampuan eksekusi sistem perangkat lunak secara utuh dari ide hingga produksi live, bukan sekadar kumpulan mockup atau demo statis. Kesuksesan halaman diukur dari kejelasan bukti sistem nyata (live URL + galeri multi-role), kemudahan eksplorasi detail proyek (`/projects/{slug}`), serta konversi pengunjung untuk menghubungi atau berdiskusi.

## Positioning

**End-to-End Delivery melalui 3 Pilar Terpadu (Vibe Coding → QA Engineering → Hosting Technology)** yang dibuktikan oleh **5 sistem produksi aktif** di domain yang berbeda:
1. **Waroeng POS & Mini-ERP SaaS** (Retail & SaaS sub-100ms, FIFO HPP, QRIS, Blind Close)
2. **Kost Prapatan Senen** (Property BI + WhatsApp AI Bot n8n/WAHA)
3. **LansiaCare** (Flutter Android + Laravel Portal & QR Deep-Link Pairing)
4. **SIPS** (Multi-Tenant EdTech SaaS 4 Role + Bulk Excel & PDF)
5. **Internal Ticketing System — DGS Support Monitor** (WhatsApp Ticket SLA + Telegram Mini App)

## Operating Context

- Pengunjung membuka situs dari desktop maupun mobile browser untuk meninjau karya, melihat tangkapan layar asli lintas role pengguna, memverifikasi tautan produksi/repositori, dan mengirim pesan kontak atau komentar publik.
- Bahasa utama adalah **Bahasa Indonesia** dengan istilah teknis standar industri (English technical terms).

## Capabilities and Constraints

- **Stack**: Laravel 13 (PHP 8.4), Inertia.js v3, React 19, TypeScript, Tailwind CSS v4, Radix UI, Neon PostgreSQL (`db:keep-alive` tiap 4 menit + `/api/health`), Docker + EasyPanel.
- **Fungsionalitas Wajib Dipertahankan**:
  - Halaman utama (`/`), halaman detail proyek (`/projects/{slug}`) dengan filter galeri screenshot multi-role & modal Lightbox.
  - Formulir Contact (`/contact`), papan Comments publik (`/comments`), dan Admin Control Center (`/dashboard`).
  - Sistem versioning (`config/version.php`, `CHANGELOG.md`, `/api/version`, serta badge versi interaktif + modal changelog di footer).
  - Seluruh 5 proyek dan aset gambar di `public/images/projects/*`.
- **Undecided**: Tidak ada daftar sertifikat eksternal resmi atau file CV PDF terpisah saat ini (tab Tracks menggunakan 3 pilar kompetensi).

## Brand Commitments

- **Nama / Identitas**: **Teten.dev** / **Suryantara Stephanus (Teten)**
- **Aset Terkonfirmasi**: Screenshot asli produksi dan multi-role untuk ke-5 proyek di `public/images/projects/`.
