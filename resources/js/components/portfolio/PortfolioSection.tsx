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
        <section
            id="portfolio"
            className="relative border-b border-slate-800/80 py-16 sm:py-24"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                            Production Systems &amp; Stack
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                            Kumpulan sistem yang berjalan di produksi beserta
                            galeri screenshot multi-role dan teknologi inti yang
                            digunakan.
                        </p>
                    </div>
                </div>

                <Tabs.Root defaultValue="projects" className="w-full">
                    <Tabs.List
                        aria-label="Portfolio Categories"
                        className="mb-8 inline-flex w-full flex-wrap gap-1 rounded-xl border border-slate-800 bg-[#111622] p-1 sm:w-auto"
                    >
                        <Tabs.Trigger
                            value="projects"
                            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-400 transition hover:text-slate-100 data-[state=active]:bg-blue-600 data-[state=active]:text-white sm:flex-none sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                            <Code className="h-4 w-4" aria-hidden="true" />
                            <span>Systems ({projects.length})</span>
                        </Tabs.Trigger>
                        <Tabs.Trigger
                            value="certificates"
                            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-400 transition hover:text-slate-100 data-[state=active]:bg-blue-600 data-[state=active]:text-white sm:flex-none sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                            <Award className="h-4 w-4" aria-hidden="true" />
                            <span>Tracks ({certificates.length})</span>
                        </Tabs.Trigger>
                        <Tabs.Trigger
                            value="techstack"
                            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-400 transition hover:text-slate-100 data-[state=active]:bg-blue-600 data-[state=active]:text-white sm:flex-none sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                            <Boxes className="h-4 w-4" aria-hidden="true" />
                            <span>Tech Stack</span>
                        </Tabs.Trigger>
                    </Tabs.List>

                    <Tabs.Content value="projects" className="focus:outline-none">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {visibleProjects.map((project, index) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    index={index}
                                />
                            ))}
                        </div>

                        {projects.length > 6 && (
                            <div className="mt-8 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowAllProjects((prev) => !prev)
                                    }
                                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-[#111622] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                                    className="overflow-hidden rounded-xl border border-slate-800 bg-[#111622] p-5 transition hover:border-slate-600"
                                >
                                    {cert.image_path && (
                                        <div className="aspect-[16/9] overflow-hidden rounded-lg border border-slate-800 bg-[#0b0f17]">
                                            <img
                                                src={cert.image_path}
                                                alt={cert.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover object-top"
                                            />
                                        </div>
                                    )}
                                    <div className="mt-4">
                                        <span className="font-mono text-xs text-blue-400">
                                            {cert.issuer} · {cert.issued_at}
                                        </span>
                                        <h3 className="mt-1 font-display text-base font-bold text-slate-100">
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
                                    className="rounded-xl border border-slate-800 bg-[#111622] p-4 transition hover:border-slate-600"
                                >
                                    <p className="font-display text-base font-bold text-slate-100">
                                        {item.name}
                                    </p>
                                    <p className="mt-1 font-mono text-xs text-slate-400">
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
