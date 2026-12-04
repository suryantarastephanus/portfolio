# 🩺 Project Dossier: LansiaCare (Website & Aplikasi Mobile)

> **Ekosistem Pemantauan Kesehatan Lansia & Caregiver Keluarga — Aplikasi Android (Flutter) + Web Portal & Pairing (Laravel + React)**

---

## 📌 Project Overview

| Informasi | Detail |
|---|---|
| **Nama Proyek** | LansiaCare (Website Portal & Aplikasi Mobile Android) |
| **URL Produksi** | [https://lansiacare.umkaem.my.id/](https://lansiacare.umkaem.my.id/) |
| **Portal Pairing QR** | `https://lansiacare.umkaem.my.id/pair?code=...` |
| **Repo Website** | [github.com/suryantarastephanus/lansiacare-web](https://github.com/suryantarastephanus/lansiacare-web.git) |
| **Repo Aplikasi** | [github.com/suryantarastephanus/lansiacare](https://github.com/suryantarastephanus/lansiacare.git) |
| **Package & Versi** | `com.umkaem.lansiacare` — **v1.3.4+18** (Android APK `arm64-v8a`) |
| **Pilar Portofolio** | **Vibe Coding** · **QA Engineering** · **Hosting Technology** |
| **Status** | 🟢 Live & Beroperasi di Produksi |

---

## 👥 Arsitektur Dual-Role (Orang Tua & Caregiver)

LansiaCare memisahkan pengalaman pengguna secara tegas antara **Lansia (Orang Tua)** yang membutuhkan antarmuka besar dan sederhana, dengan **Keluarga (Caregiver)** yang memantau kondisi kesehatan dari jarak jauh:

| Role | Akses & Autentikasi | Cakupan Fitur & Wewenang |
|---|---|---|
| **Orang Tua (Lansia)** | Mode lokal / Google Sign-In opsional | Numpad jumbo untuk catat **Gula Darah**, **Tekanan Darah (Tensi & Nadi)**, **Berat Badan**, jadwal **Minum Obat**, **Jam Makan + Alarm 2 Jam**, grafik tren 7–30 hari, ekspor laporan **PDF**, tombol **SOS Darurat & WhatsApp Keluarga**, serta generate **QR Code Pairing**. |
| **Caregiver (Keluarga)** | Wajib Google Sign-In + Scan QR / Kode Pairing | Mode **read-only** untuk memantau ringkasan gula darah, tensi, dan berat badan orang tua secara real-time via **Supabase**, serta menerima notifikasi darurat via **Firebase Cloud Messaging (FCM)**. |

---

## 💻 Tech Stack & Arsitektur

### Aplikasi Mobile (`lansiacare-flutter`)
- **Framework & State**: Flutter (Dart `^3.8.0`), Riverpod 3 (`flutter_riverpod`), GoRouter, Freezed (`freezed_annotation`), Dio.
- **Backend & Cloud**: Supabase (`supabase_flutter`), Google Sign-In, Firebase Core & Firebase Cloud Messaging (`firebase_messaging`).
- **Fitur Native & Utilitas**: `qr_flutter` & `mobile_scanner` (pairing keluarga), `flutter_local_notifications` + `timezone` (pengingat obat & alarm makan 2 jam), `pdf` & `printing` (ekspor rekap kontrol dokter), `flutter_native_contact_picker`, `flutter_secure_storage`.

### Website Portal (`lansiacare-web`)
- **Frontend**: React 19, Inertia.js v2, TypeScript, Tailwind CSS v4, Radix UI Primitives, Lucide Icons, Alpine.js.
- **Backend & Hosting**: Laravel (PHP 8.4), Docker containerization, distribusi langsung APK `arm64-v8a`, Deep-Link Pairing (`/pair`), Riwayat Versi (`/riwayat-versi`), FAQ (`/faq`), serta dokumen legal (`/privacy-policy`, `/terms-of-service`).

---

## 🚀 Peran & Kontribusi Utama

### 1. ⚡ Vibe Coding (Mobile App & Web Portal Development)
- **Antarmuka Lansia-Friendly**: Desain kontras tinggi dengan *Numpad Jumbo* untuk input gula darah (`mg/dL`), tensi (`mmHg`), dan berat badan (`kg`) agar minim salah ketik.
- **Manajemen Obat & Alarm 2 Jam Sesudah Makan**: Penjadwalan pengingat minum obat harian serta alarm otomatis 2 jam pasca-makan untuk pengecekan gula darah.
- **Protokol Darurat & SOS WhatsApp**: Panduan cepat penanganan kondisi kritis (gula darah tinggi $\ge 300\text{ mg/dL}$ dan protokol hipoglikemia 15-15) terintegrasi dengan tombol panggilan dan pesan WhatsApp ke kontak darurat keluarga.
- **QR Pairing & Deep-Link Web**: Sistem penautan akun Orang Tua–Caregiver melalui QR Code maupun tautan web (`https://lansiacare.umkaem.my.id/pair?code=...`).
- **Website Showcase & Distribusi APK**: Membangun portal web interaktif lengkap dengan preview vital signs, carousel layar aplikasi, halaman pairing kode, serta distribusi APK rilis langsung.

### 2. 🔍 QA Engineering (Pengujian & Rilis Berkelanjutan)
- **Dual-Role & Permission Testing**: Verifikasi pemisahan hak akses **Orang Tua** vs **Caregiver** (*read-only*), kewajiban Google Sign-In untuk Caregiver, serta sinkronisasi data via Supabase.
- **Safety & Emergency Protocol Verification**: Pengujian alur protokol darurat, trigger notifikasi FCM, alarm 2 jam, dan validasi kontak darurat saat belum dikonfigurasi.
- **Release Pipeline & Versioning**: Pengelolaan build rilis terstruktur dari `v1.0.0+1` hingga `v1.3.4+18` (`arm64-v8a`) dengan catatan build otomatis dan pengujian di perangkat Android fisik maupun Firebase App Distribution.

### 3. 🌐 Hosting Technology & DevOps
- **Web Deployment & Containerization**: Packaging aplikasi Laravel + React menggunakan Docker untuk deployment produksi di `lansiacare.umkaem.my.id`.
- **Direct APK Distribution & Deep Linking**: Konfigurasi web routing `/pair` dan hosting file APK `arm64-v8a` berkecepatan tinggi melalui portal web.
- **Cloud & Notification Infrastructure**: Integrasi proyek Supabase, Firebase App Distribution, dan FCM untuk sinkronisasi lintas perangkat.

---

## 📸 Galeri Screenshot Hasil Capture

Semua screenshot telah dikumpulkan dan disimpan di:
- **Dokumentasi**: `docs/projects/lansiacare/screenshots/`
- **Aset Publik Portofolio**: `public/images/projects/lansiacare/`

### A. Website Portal (`lansiacare.umkaem.my.id`)

#### 1. Landing Page (Hero Section)
![Landing Page LansiaCare](screenshots/00_web_landing_hero.png)
*Halaman utama website LansiaCare dengan preview interaktif Gula Darah, Tensi, Berat Badan, dan tombol unduh APK.*

#### 2. Portal Pairing QR & Kode Keluarga
![Portal Pairing LansiaCare](screenshots/01_web_pair.png)
*Halaman deep-link pairing (`https://lansiacare.umkaem.my.id/pair?code=LANSIA99`) untuk menghubungkan Caregiver dengan akun Orang Tua.*

#### 3. Riwayat Versi & Unduhan APK
![Riwayat Versi LansiaCare](screenshots/03_web_versions.png)
*Daftar riwayat rilis aplikasi Android beserta tautan unduhan APK.*

#### 4. Halaman FAQ
![FAQ LansiaCare](screenshots/02_web_faq.png)
*Pusat bantuan dan pertanyaan umum seputar penggunaan aplikasi bagi lansia dan keluarga.*

---

### B. Aplikasi Mobile Android (`com.umkaem.lansiacare`)

#### 5. Beranda & Ringkasan Kesehatan
![Beranda Aplikasi LansiaCare](screenshots/07_app_beranda.png)
*Layar utama dengan tombol besar menampilkan ringkasan gula darah, tensi, berat badan, dan pengingat obat.*

#### 6. Menu Catat Kesehatan Cepat
![Menu Catat LansiaCare](screenshots/08_app_catat.png)
*Pilihan pencatatan cepat gula darah, tensi, berat badan, serta jam makan dengan alarm 2 jam sesudah makan.*

#### 7. Riwayat Lengkap & Grafik Tren
![Riwayat Aplikasi LansiaCare](screenshots/09_app_riwayat.png)
*Grafik tren 7, 14, hingga 30 hari beserta target normal dan fitur ekspor PDF untuk kontrol dokter.*

#### 8. Pengaturan & Pemilihan Peran
![Pengaturan Aplikasi LansiaCare](screenshots/10_app_atur.png)
*Pengaturan peran Orang Tua/Caregiver, tema nyaman, kontak darurat, dan penautan akun Google.*

#### 9. Pemantauan Keluarga (Caregiver)
![Pemantauan Keluarga LansiaCare](screenshots/11_app_caregiver.png)
*Tampilan berbagi QR Orang Tua dan akses pemantauan jarak jauh bagi Caregiver.*

---

## 📂 Daftar File Screenshot yang Tersedia

| File | Sumber / Resolusi | Keterangan |
|---|---|---|
| `00_web_landing_hero.png` | Web (1440×900 @1.5x) | Hero Section Website LansiaCare |
| `00_web_landing_full.png` | Web (Full Page) | Tampilan Penuh Halaman Depan Website |
| `01_web_pair.png` | Web (1440×900 @1.5x) | Halaman Pairing Kode Keluarga (`/pair`) |
| `02_web_faq.png` | Web (1440×900 @1.5x) | Halaman FAQ (`/faq`) |
| `03_web_versions.png` | Web (1440×900 @1.5x) | Halaman Riwayat Versi & APK (`/riwayat-versi`) |
| `04_web_privacy.png` | Web (1440×900 @1.5x) | Kebijakan Privasi (`/privacy-policy`) |
| `05_web_terms.png` | Web (1440×900 @1.5x) | Syarat & Ketentuan (`/terms-of-service`) |
| `06_web_login.png` | Web (1440×900 @1.5x) | Halaman Login Portal Web (`/login`) |
| `07_app_beranda.png` | Android App | Beranda & Ringkasan Kesehatan Lansia |
| `08_app_catat.png` | Android App | Menu Catat Kesehatan & Alarm Makan |
| `09_app_riwayat.png` | Android App | Riwayat Lengkap, Grafik Tren & Ekspor PDF |
| `10_app_atur.png` | Android App | Pengaturan Peran, Kontak Darurat & Tema |
| `11_app_caregiver.png` | Android App | Pemantauan Keluarga & QR Pairing |
