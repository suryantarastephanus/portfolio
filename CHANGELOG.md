# Changelog — Teten.dev Portfolio

Semua perubahan signifikan pada proyek ini dicatat mengikuti standar [Semantic Versioning](https://semver.org/).

## [1.1.2] - 2026-12-05
### Changed
- Menyeragamkan logo di seluruh website (`AppLogoIcon`, `AppLogo`, halaman Auth, Dashboard, dan `Footer`) menggunakan logo kustom **Teten.dev** yang sama dengan `favicon.svg`.

## [1.1.1] - 2026-12-05
### Added
- Logo & set favicon kustom **Teten.dev** (`favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `favicon.ico`) serta integrasi pada `Navbar.tsx`.

## [1.1.0] - 2026-12-05
### Changed
- **Impeccable Redesign (Precision Instrument Telemetry Deck)**: Mengganti seluruh sistem visual ke latar matte charcoal-slate `#0B0F17`, permukaan titanium `#111622`, border hairline `#1E293B`, sinyal `#10B981`, aksen cobalt `#3B82F6`, serta tipografi `Barlow` + `JetBrains Mono`.
- **Live System Inspector (First Viewport)**: Pengunjung dapat langsung menginspeksi screenshot & status ke-5 sistem produksi dari viewport pertama.
- **3-Station Delivery Method & Numbered Plates**: Penyajian alur kerja 3 stasiun dan kartu proyek bernomor `PLATE 01`–`PLATE 05`.

## [1.0.1] - 2026-12-05
### Changed
- Pembaruan `README.md` utama portofolio dengan informasi repositori GitHub, URL produksi EasyPanel, dan ringkasan 5 dossier proyek.
- Pembaruan link `Repository` di `app-header.tsx` dari `laravel/react-starter-kit` ke `https://github.com/suryantarastephanus/portfolio`.
- Pembersihan akhiran `.git` pada `repo_url` 5 proyek di `PortfolioSeeder.php` agar tautan langsung membuka halaman repositori GitHub.

## [1.0.0] - 2026-12-05
### Added
- **Portfolio UI (Opsi A + Space Grotesk & Archivo)**: Landing page dengan Hero + Typewriter, About + 3 Stat Cards, 3-Tab Portfolio Showcase (`Projects`, `Tracks`, `Tech Stack`), Contact Form, dan Public Comments Board.
- **5 Project Dossiers & Multi-Role Gallery**: Halaman detail `/projects/{slug}` lengkap dengan filter role dan Lightbox preview untuk Waroeng POS, Kost Prapatan Senen, LansiaCare, SIPS, dan Internal Ticketing System (DGS Support Monitor).
- **Neon PostgreSQL & Keep-Alive**: Konfigurasi `pgsql` (`PDO::ATTR_EMULATE_PREPARES => true`), command `php artisan db:keep-alive` tiap 4 menit via Supervisor scheduler, dan endpoint `GET /api/health`.
- **Admin Control Center**: Dashboard moderasi komentar, manajemen pesan kontak, dan pemantauan ping Neon DB.
- **Software Versioning**: Single Source of Truth `config/version.php`, endpoint `GET /api/version`, dan badge versi interaktif di footer.
