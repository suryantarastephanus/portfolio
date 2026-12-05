# 🚀 Teten.dev — Full-Stack, QA & Cloud Systems Portfolio

[![Version](https://img.shields.io/badge/Version-v1.0.1-6366F1?style=flat)](./CHANGELOG.md)
[![PHP 8.4](https://img.shields.io/badge/PHP-8.4-777BB4?style=flat&logo=php&logoColor=white)](https://www.php.net/)
[![Laravel 13](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=flat&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19.x-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev)
[![Inertia.js v3](https://img.shields.io/badge/Inertia.js-v3-9553E9?style=flat&logo=inertia&logoColor=white)](https://inertiajs.com)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Neon PostgreSQL](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=flat&logo=postgresql&logoColor=black)](https://neon.tech)

Portofolio resmi **Suryantara Stephanus (Teten)** — menampilkan proyek produksi di 3 pilar utama: **Vibe Coding**, **QA Engineering**, dan **Hosting Technology**.

- **Production URL**: [https://1st-portfolio.nbpypt.easypanel.host/](https://1st-portfolio.nbpypt.easypanel.host/)
- **GitHub Repository**: [https://github.com/suryantarastephanus/portfolio](https://github.com/suryantarastephanus/portfolio)
- **GitHub Profile**: [https://github.com/suryantarastephanus](https://github.com/suryantarastephanus)

---

## 📂 Proyek yang Ditampilkan (`docs/projects/`)

| Proyek | Kategori | Repository | Dossier |
|---|---|---|---|
| **Waroeng POS & Mini-ERP SaaS** | SaaS & Retail ERP | [`suryantarastephanus/kasir`](https://github.com/suryantarastephanus/kasir) | [`docs/projects/waroeng-pos`](docs/projects/waroeng-pos/README.md) |
| **Kost Prapatan Senen** | Property & AI Automation | [`suryantarastephanus/kostprapatansenen`](https://github.com/suryantarastephanus/kostprapatansenen) | [`docs/projects/kostprapatansenen`](docs/projects/kostprapatansenen/README.md) |
| **LansiaCare (Web & Mobile)** | Mobile & Web HealthTech | [`suryantarastephanus/lansiacare`](https://github.com/suryantarastephanus/lansiacare) | [`docs/projects/lansiacare`](docs/projects/lansiacare/README.md) |
| **SIPS — Pembayaran Sekolah** | EdTech SaaS | [`suryantarastephanus/sekolah`](https://github.com/suryantarastephanus/sekolah) | [`docs/projects/sips`](docs/projects/sips/README.md) |
| **Internal Ticketing System (DGS)** | Internal Ticketing & Ops | [`suryantarastephanus/bot-tele-phyton`](https://github.com/suryantarastephanus/bot-tele-phyton) | [`docs/projects/dgs-pipeline`](docs/projects/dgs-pipeline/README.md) |

---

## 🛠️ Tech Stack & Arsitektur

- **Backend**: Laravel 13 (PHP 8.4), Laravel Fortify + Passkeys, Wayfinder Typed Routing.
- **Frontend**: React 19, Inertia.js v3, TypeScript, Tailwind CSS v4 (Opsi A Deep Space Indigo-Violet + `Space Grotesk` / `Archivo`), Radix UI, Lucide Icons.
- **Database**: **Neon Serverless PostgreSQL** (`pgsql` + `PDO::ATTR_EMULATE_PREPARES => true` untuk PgBouncer `-pooler`).
- **Neon Keep-Alive (Anti-Suspend)**:
  - Command `php artisan db:keep-alive` dijadwalkan setiap 4 menit di `routes/console.php` melalui `[program:scheduler]` di `docker/supervisord.conf`.
  - Endpoint publik `GET /api/health` untuk monitoring & ping eksternal.
- **Versioning**: Single Source of Truth di `config/version.php`, `CHANGELOG.md`, `GET /api/version`, dan badge versi interaktif di footer.

---

## 🚀 Pengembangan & Pengujian Lokal

```bash
# Install dependencies
composer install
npm install

# Migrasi & seed 5 proyek ke database
php artisan migrate --force
php artisan db:seed --force

# Jalankan build & tests
npm run types:check
npm run build
php artisan test --compact --filter=PortfolioTest
```
