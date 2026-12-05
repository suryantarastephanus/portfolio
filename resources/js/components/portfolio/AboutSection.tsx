import type { PortfolioStats } from '@/types/portfolio';
import { Award, Code, Clock, Sparkles } from 'lucide-react';

interface AboutSectionProps {
    stats: PortfolioStats;
}

export default function AboutSection({ stats }: AboutSectionProps) {
    const statCards = [
        {
            icon: Code,
            value: stats.projectsCount,
            label: 'Total Projects',
            description: 'Sistem produksi web, mobile, & internal ops',
            accent: 'from-[#6366f1]/20 to-indigo-500/5',
        },
        {
            icon: Award,
            value: stats.certificatesCount,
            label: 'Competency Tracks',
            description: 'Full-Stack, QA Automation, & Cloud Hosting',
            accent: 'from-[#a855f7]/20 to-purple-500/5',
        },
        {
            icon: Clock,
            value: `${stats.yearsExperience}+`,
            label: 'Years Experience',
            description: 'Membangun & mengelola sistem end-to-end',
            accent: 'from-indigo-500/20 to-[#a855f7]/10',
        },
    ];

    return (
        <section id="about" className="relative py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent sm:text-4xl">
                        About Me
                    </h2>
                    <p className="mt-3 inline-flex items-center justify-center gap-2 text-sm text-slate-300 sm:text-base">
                        <Sparkles
                            className="h-4 w-4 text-purple-400"
                            aria-hidden="true"
                        />
                        Transforming operational complexity into reliable digital
                        systems
                        <Sparkles
                            className="h-4 w-4 text-purple-400"
                            aria-hidden="true"
                        />
                    </p>
                </div>

                <div className="grid items-center gap-10 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-7">
                        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                            Hello, I&apos;m{' '}
                            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Suryantara Stephanus (Teten)
                            </span>
                        </h3>

                        <p className="text-base leading-relaxed text-slate-300">
                            Saya berfokus pada pengembangan sistem end-to-end yang
                            langsung dipakai di operasional nyata—mulai dari
                            kasir minimarket sub-100ms (<strong>Waroeng POS</strong>),
                            manajemen properti &amp; AI WhatsApp bot (
                            <strong>Kost Prapatan Senen</strong>), ekosistem
                            kesehatan lansia Android &amp; Web (
                            <strong>LansiaCare</strong>), platform pembayaran
                            sekolah multi-tenant (<strong>SIPS</strong>), hingga{' '}
                            <strong>Internal Ticketing System</strong> berbasis
                            WhatsApp &amp; Telegram Mini App.
                        </p>

                        <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                            Setiap proyek dirancang tidak hanya sampai selesai
                            ditulis, tetapi juga diuji menyeluruh lintas role
                            (QA Engineering) dan di-deploy dengan infrastruktur
                            yang stabil dan aman (Hosting Technology).
                        </p>
                    </div>

                    <div className="flex justify-center lg:col-span-5 lg:justify-end">
                        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/15 bg-[#0f1124]/80 p-2 shadow-[0_0_50px_rgba(99,102,241,0.22)] backdrop-blur-xl sm:h-72 sm:w-72">
                            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#6366f1]/20 via-[#030014] to-[#a855f7]/20 text-center p-6">
                                <span className="font-display text-5xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent">
                                    SS
                                </span>
                                <span className="mt-2 font-mono text-xs tracking-widest text-indigo-300 uppercase">
                                    Vibe · QA · Hosting
                                </span>
                                <span className="mt-3 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                                    Available for Projects
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3 Stat Cards */}
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {statCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.label}
                                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0f1124]/75 p-6 backdrop-blur-lg transition duration-300 hover:border-indigo-400/30 hover:bg-[#0f1124]/95"
                            >
                                <div
                                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent} opacity-60 transition-opacity group-hover:opacity-100`}
                                />
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-indigo-300 transition-transform group-hover:rotate-6">
                                            <Icon
                                                className="h-6 w-6"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <span className="font-display text-3xl font-bold text-white">
                                            {card.value}
                                        </span>
                                    </div>
                                    <p className="mt-4 font-display text-sm font-semibold tracking-wide text-slate-100 uppercase">
                                        {card.label}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
