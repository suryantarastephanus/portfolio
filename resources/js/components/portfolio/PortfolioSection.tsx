import type { Certificate, Project } from '@/types/portfolio';
import * as Tabs from '@radix-ui/react-tabs';
import { Award, Boxes, ChevronDown, ChevronUp, Code } from 'lucide-react';
import { useState } from 'react';
import ProjectCard from './ProjectCard';

interface PortfolioSectionProps {
    projects: Project[];
    certificates: Certificate[];
}

const TECH_STACK_ITEMS = [
    { name: 'Laravel 13', category: 'Backend Framework' },
    { name: 'React 19', category: 'Frontend UI' },
    { name: 'Inertia.js v3', category: 'SPA Bridge' },
    { name: 'TypeScript', category: 'Type Safety' },
    { name: 'Tailwind CSS v4', category: 'Design System' },
    { name: 'PostgreSQL / Neon', category: 'Serverless DB' },
    { name: 'Flutter & Riverpod', category: 'Mobile Android' },
    { name: 'Python & Flask', category: 'Bots & Services' },
    { name: 'Pest & Playwright', category: 'QA Automation' },
    { name: 'Docker & EasyPanel', category: 'Cloud Hosting' },
    { name: 'n8n & WAHA', category: 'AI & Workflow' },
    { name: 'Cloudflare & Nginx', category: 'Edge & Security' },
];

export default function PortfolioSection({
    projects,
    certificates,
}: PortfolioSectionProps) {
    const [showAllProjects, setShowAllProjects] = useState(false);

    const visibleProjects = showAllProjects ? projects : projects.slice(0, 6);

    return (
        <section id="portfolio" className="relative py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 text-center">
                    <h2 className="font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent sm:text-4xl">
                        Portfolio Showcase
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                        Jelajahi sistem produksi yang telah saya bangun, arsitektur
                        teknologi yang digunakan, serta track kompetensi teknis.
                    </p>
                </div>

                <Tabs.Root defaultValue="projects" className="w-full">
                    <Tabs.List
                        aria-label="Portfolio Categories"
                        className="mx-auto mb-10 grid max-w-2xl grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#0f1124]/80 p-1.5 backdrop-blur-xl"
                    >
                        <Tabs.Trigger
                            value="projects"
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#6366f1]/30 data-[state=active]:to-[#a855f7]/30 data-[state=active]:text-white data-[state=active]:border data-[state=active]:border-indigo-400/30 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <Code className="h-4 w-4" aria-hidden="true" />
                            <span>Projects ({projects.length})</span>
                        </Tabs.Trigger>
                        <Tabs.Trigger
                            value="certificates"
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#6366f1]/30 data-[state=active]:to-[#a855f7]/30 data-[state=active]:text-white data-[state=active]:border data-[state=active]:border-indigo-400/30 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <Award className="h-4 w-4" aria-hidden="true" />
                            <span>Tracks ({certificates.length})</span>
                        </Tabs.Trigger>
                        <Tabs.Trigger
                            value="techstack"
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#6366f1]/30 data-[state=active]:to-[#a855f7]/30 data-[state=active]:text-white data-[state=active]:border data-[state=active]:border-indigo-400/30 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <Boxes className="h-4 w-4" aria-hidden="true" />
                            <span>Tech Stack</span>
                        </Tabs.Trigger>
                    </Tabs.List>

                    <Tabs.Content value="projects" className="focus:outline-none">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {visibleProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>

                        {projects.length > 6 && (
                            <div className="mt-8 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowAllProjects((prev) => !prev)
                                    }
                                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-indigo-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                                >
                                    <span>
                                        {showAllProjects
                                            ? 'See Less'
                                            : 'See More'}
                                    </span>
                                    {showAllProjects ? (
                                        <ChevronUp
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <ChevronDown
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    )}
                                </button>
                            </div>
                        )}
                    </Tabs.Content>

                    <Tabs.Content
                        value="certificates"
                        className="focus:outline-none"
                    >
                        <div className="grid gap-6 md:grid-cols-3">
                            {certificates.map((cert) => (
                                <div
                                    key={cert.id}
                                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f1124]/75 p-5 backdrop-blur-lg transition hover:border-purple-400/40"
                                >
                                    {cert.image_path && (
                                        <div className="aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#030014]">
                                            <img
                                                src={cert.image_path}
                                                alt={cert.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover object-top"
                                            />
                                        </div>
                                    )}
                                    <div className="mt-4">
                                        <span className="font-mono text-xs text-indigo-300">
                                            {cert.issuer} · {cert.issued_at}
                                        </span>
                                        <h3 className="mt-1 font-display text-base font-semibold text-white">
                                            {cert.title}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Tabs.Content>

                    <Tabs.Content
                        value="techstack"
                        className="focus:outline-none"
                    >
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                            {TECH_STACK_ITEMS.map((item) => (
                                <div
                                    key={item.name}
                                    className="group rounded-2xl border border-white/10 bg-[#0f1124]/75 p-5 text-center backdrop-blur-lg transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-[#0f1124]"
                                >
                                    <p className="font-display text-base font-semibold text-white group-hover:text-indigo-300">
                                        {item.name}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {item.category}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Tabs.Content>
                </Tabs.Root>
            </div>
        </section>
    );
}
