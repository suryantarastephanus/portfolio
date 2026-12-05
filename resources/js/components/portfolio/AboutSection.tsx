import type { PortfolioStats } from '@/types/portfolio';

interface AboutSectionProps {
    stats: PortfolioStats;
}

const STATIONS = [
    {
        code: '01',
        title: 'Vibe Coding & Full-Stack Architecture',
        detail: 'Membangun aplikasi web & mobile (Laravel 13, React 19, Inertia v3, Flutter, Python) dengan fokus pada kecepatan operasional nyata, seperti terminal kasir sub-100ms dan skema multi-tenant.',
        deliverable: 'Production Code & Database Schema',
    },
    {
        code: '02',
        title: 'QA Engineering & Multi-Role Audit',
        detail: 'Menguji alur bisnis kritis lintas hak akses (Super Admin, Admin, Supervisor, Kasir, Caregiver, Viewer), validasi edge-case keuangan, serta automated suite dengan Pest, Pytest, dan Playwright.',
        deliverable: 'Zero-Regression & Security Trail',
    },
    {
        code: '03',
        title: 'Hosting Technology & DevOps',
        detail: 'Menyiapkan container Docker multi-stage, reverse proxy Nginx, Cloudflare SSL, PostgreSQL tuning, serta mekanisme keep-alive Neon Serverless agar sistem berjalan stabil 24/7.',
        deliverable: 'Live Cloud Deployment & Monitoring',
    },
];

export default function AboutSection({ stats }: AboutSectionProps) {
    return (
        <section
            id="about"
            className="relative border-b border-slate-800/80 py-16 sm:py-24"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-5">
                        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                            End-to-End Delivery Method
                        </h2>
                        <p className="text-base leading-relaxed text-slate-300">
                            Setiap proyek dikerjakan melalui tiga stasiun berurutan:
                            dari perancangan arsitektur, pengujian ketat lintas
                            role, hingga kesiapan infrastruktur produksi.
                        </p>

                        {/* Clean Tabular Telemetry Strip */}
                        <dl className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6">
                            <div>
                                <dt className="font-mono text-[11px] text-slate-400 uppercase">
                                    Systems
                                </dt>
                                <dd className="mt-1 font-display text-3xl font-bold text-slate-50 tabular-nums">
                                    {stats.projectsCount}
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[11px] text-slate-400 uppercase">
                                    Tracks
                                </dt>
                                <dd className="mt-1 font-display text-3xl font-bold text-slate-50 tabular-nums">
                                    {stats.certificatesCount}
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[11px] text-slate-400 uppercase">
                                    Experience
                                </dt>
                                <dd className="mt-1 font-display text-3xl font-bold text-slate-50 tabular-nums">
                                    {stats.yearsExperience}+ yr
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {/* Sequential 3-Station Pipeline */}
                    <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#111622] lg:col-span-7">
                        {STATIONS.map((station) => (
                            <div
                                key={station.code}
                                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6"
                            >
                                <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded border border-slate-700 bg-[#0b0f17] font-mono text-xs font-semibold text-blue-400">
                                    {station.code}
                                </span>
                                <div className="space-y-1.5">
                                    <h3 className="font-display text-lg font-bold text-slate-100">
                                        {station.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        {station.detail}
                                    </p>
                                    <p className="pt-1 font-mono text-xs text-emerald-400">
                                        Output: {station.deliverable}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
