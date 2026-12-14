import type { Project } from '@/types/portfolio';
import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Globe, Mail } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
    projects: Project[];
}

export default function HeroSection({ projects }: HeroSectionProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeProject = projects[activeIndex] ?? projects[0];

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            className="relative border-b border-slate-800/80 pt-24 pb-14 sm:pt-28 sm:pb-20"
        >
            <div className="mx-auto grid w-full max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
                {/* Left Column: Direct Thesis & Actions */}
                <div className="min-w-0 space-y-6 lg:col-span-5">
                    <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
                        Full-Stack &amp; QA Engineer Building Production Systems.
                    </h1>

                    <p className="max-w-lg text-base leading-relaxed text-slate-300">
                        Suryantara Stephanus (Teten) — merancang, menguji secara
                        menyeluruh, dan mengelola infrastruktur cloud untuk
                        aplikasi POS sub-100ms, properti AI, healthtech lansia,
                        edtech multi-tenant, hingga ticketing internal.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                            type="button"
                            onClick={() => scrollTo('portfolio')}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                            <span>Inspect All {projects.length} Systems</span>
                            <ArrowUpRight
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollTo('contact')}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-[#111622] px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-[#161d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            <span>Contact</span>
                        </button>
                    </div>

                    {/* Direct Identity Links */}
                    <div className="flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
                        <a
                            href="https://github.com/suryantarastephanus"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex cursor-pointer items-center gap-1.5 text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                        >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            <span>github.com/suryantarastephanus</span>
                        </a>
                        <a
                            href="https://waroeng.umkaem.my.id/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex cursor-pointer items-center gap-1.5 text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                        >
                            <Globe className="h-4 w-4" aria-hidden="true" />
                            <span>waroeng.umkaem.my.id</span>
                        </a>
                    </div>
                </div>

                {/* Right Column: Interactive Live System Inspector */}
                {activeProject && (
                    <div className="min-w-0 lg:col-span-7">
                        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#111622] shadow-2xl">
                            {/* Instrument Header Bar */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0d121c] px-4 py-2.5">
                                <div className="flex items-center gap-2.5">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                    <span className="font-mono text-xs font-medium text-slate-200">
                                        SYSTEM INSPECTOR · PLATE 0
                                        {activeIndex + 1}
                                    </span>
                                </div>
                                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
                                    {activeProject.status}
                                </span>
                            </div>

                            {/* Selector Grid (2 rows on desktop) */}
                            <div
                                role="tablist"
                                aria-label="Pilih sistem untuk diinspeksi"
                                className="grid grid-cols-2 border-b border-slate-800 bg-[#0e131e] sm:grid-cols-4"
                            >
                                {projects.map((proj, idx) => {
                                    const selected = idx === activeIndex;
                                    return (
                                        <button
                                            key={proj.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={selected}
                                            onClick={() => setActiveIndex(idx)}
                                            className={`min-w-0 cursor-pointer border-r border-b border-slate-800 px-3 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                                                selected
                                                    ? 'bg-[#161d2d] text-white shadow-[inset_0_-2px_0_0_#3b82f6]'
                                                    : 'text-slate-400 hover:bg-[#131926] hover:text-slate-200'
                                            }`}
                                        >
                                            <span className="block font-mono text-[10px] text-slate-400">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                            <span className="block truncate text-xs font-semibold">
                                                {proj.title.split('—')[0].split('(')[0].trim()}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Active Artifact Viewport */}
                            <div className="p-4">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-slate-800 bg-[#0b0f17]">
                                    {activeProject.thumbnail_path ? (
                                        <img
                                            src={activeProject.thumbnail_path}
                                            alt={activeProject.title}
                                            className="h-full w-full object-cover object-top"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
                                            No Preview Available
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                    <div className="min-w-0 flex-1 space-y-1.5">
                                        <h2 className="truncate font-display text-lg font-bold text-slate-100">
                                            {activeProject.title}
                                        </h2>
                                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-300">
                                            {activeProject.description}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-2">
                                        {activeProject.live_url && (
                                            <a
                                                href={activeProject.live_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0b0f17] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                                            >
                                                <span>Live</span>
                                                <ExternalLink
                                                    className="h-3.5 w-3.5"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        )}
                                        <Link
                                            href={`/projects/${activeProject.slug}`}
                                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                                        >
                                            <span>Open Case Study</span>
                                            <ArrowRight
                                                className="h-3.5 w-3.5"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
