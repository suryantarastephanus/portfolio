import {
    ArrowUpRight,
    Code2,
    Cpu,
    Github,
    Globe,
    Mail,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const ROLES = [
    'Vibe Coding Architect',
    'QA & Automation Engineer',
    'Cloud Hosting & DevOps',
];

const HERO_STACK = ['Laravel 13', 'React 19', 'TypeScript', 'PostgreSQL', 'Docker'];

export default function HeroSection() {
    const [displayText, setDisplayText] = useState('');
    const [roleIdx, setRoleIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const current = ROLES[roleIdx];
        const delay = isDeleting ? 45 : 85;

        const timer = setTimeout(() => {
            if (!isDeleting && charIdx < current.length) {
                setDisplayText(current.slice(0, charIdx + 1));
                setCharIdx((c) => c + 1);
            } else if (!isDeleting && charIdx === current.length) {
                setTimeout(() => setIsDeleting(true), 1600);
            } else if (isDeleting && charIdx > 0) {
                setDisplayText(current.slice(0, charIdx - 1));
                setCharIdx((c) => c - 1);
            } else {
                setIsDeleting(false);
                setRoleIdx((r) => (r + 1) % ROLES.length);
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [charIdx, isDeleting, roleIdx]);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 84;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center pt-20 pb-14"
        >
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                {/* Left Column */}
                <div className="space-y-6 lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
                        <Sparkles
                            className="h-4 w-4 text-indigo-400"
                            aria-hidden="true"
                        />
                        <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-xs font-medium text-transparent sm:text-sm">
                            Ready to Innovate &amp; Ship Production Systems
                        </span>
                    </div>

                    <div className="space-y-3">
                        <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:leading-[1.08]">
                            Full-Stack{' '}
                            <span className="bg-gradient-to-r from-[#6366f1] via-indigo-400 to-[#a855f7] bg-clip-text text-transparent">
                                Systems
                            </span>
                            <br />
                            &amp; QA Engineer
                        </h1>

                        <div
                            className="flex h-8 items-center font-display text-lg font-medium text-slate-200 sm:text-2xl"
                            aria-live="polite"
                        >
                            <span>{displayText}</span>
                            <span
                                aria-hidden="true"
                                className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-gradient-to-b from-[#6366f1] to-[#a855f7]"
                            />
                        </div>
                    </div>

                    <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                        Merancang dan menguji aplikasi produksi berkecepatan tinggi:
                        mulai dari sistem kasir POS sub-100ms, portal manajemen
                        properti berbasis AI, aplikasi kesehatan lansia, hingga
                        internal ticketing &amp; automasi operasional.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {HERO_STACK.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm transition hover:border-indigo-400/40 hover:bg-white/10"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                            type="button"
                            onClick={() => scrollTo('portfolio')}
                            className="group relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition duration-200 hover:scale-[1.02] hover:shadow-indigo-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <span>Explore Projects</span>
                            <ArrowUpRight
                                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollTo('contact')}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition duration-200 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            <span>Contact Me</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <a
                            href="https://github.com/suryantarastephanus"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub Suryantara Stephanus"
                            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-indigo-400/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <Github className="h-5 w-5" aria-hidden="true" />
                        </a>
                        <a
                            href="https://waroeng.umkaem.my.id/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Live Production Showcase"
                            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-indigo-400/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <Globe className="h-5 w-5" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                {/* Right Column: Interactive Architecture Card */}
                <div className="lg:col-span-5">
                    <div className="relative rounded-2xl border border-white/10 bg-[#0f1124]/80 p-6 shadow-2xl backdrop-blur-xl">
                        <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-[#6366f1]/20 via-transparent to-[#a855f7]/20" />
                        <div className="relative space-y-5">
                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <div className="flex items-center gap-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                    <span className="font-mono text-xs text-slate-300">
                                        3 Core Engineering Pillars
                                    </span>
                                </div>
                                <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-xs text-indigo-300">
                                    5 Live Systems
                                </span>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-indigo-400/30">
                                    <div className="rounded-lg bg-indigo-500/20 p-2 text-indigo-300">
                                        <Code2
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div>
                                        <h2 className="font-display text-sm font-semibold text-white">
                                            Vibe Coding &amp; Full-Stack
                                        </h2>
                                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                                            Laravel 13, Inertia v3, React 19,
                                            Flutter, dan arsitektur multi-tenant
                                            presisi tinggi.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-purple-400/30">
                                    <div className="rounded-lg bg-purple-500/20 p-2 text-purple-300">
                                        <ShieldCheck
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div>
                                        <h2 className="font-display text-sm font-semibold text-white">
                                            QA Engineering &amp; Audit
                                        </h2>
                                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                                            Automated testing (Pest, Pytest),
                                            multi-role RBAC isolation, &amp;
                                            end-to-end Playwright verification.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-indigo-400/30">
                                    <div className="rounded-lg bg-indigo-500/20 p-2 text-indigo-300">
                                        <Cpu
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div>
                                        <h2 className="font-display text-sm font-semibold text-white">
                                            Hosting Technology &amp; DevOps
                                        </h2>
                                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                                            Docker, EasyPanel, Nginx, Cloudflare
                                            SSL, &amp; Neon Serverless
                                            PostgreSQL.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
