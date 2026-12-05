import type { Project } from '@/types/portfolio';
import { Link } from '@inertiajs/react';
import { ArrowRight, ExternalLink, Lock } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    const plateNumber = String(index + 1).padStart(2, '0');

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#111622] transition duration-200 hover:border-slate-600">
            {/* Header Strip */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-[#0e131e] px-4 py-2.5">
                <span
                    className="min-w-0 truncate font-mono text-[11px] font-medium text-slate-400"
                    title={`PLATE ${plateNumber} · ${project.category}`}
                >
                    PLATE {plateNumber} · {project.category}
                </span>
                <span className="shrink-0 whitespace-nowrap rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                    {project.status}
                </span>
            </div>

            {/* Thumbnail */}
            <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-800 bg-[#0b0f17]">
                {project.thumbnail_path ? (
                    <img
                        src={project.thumbnail_path}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-slate-400">
                        No Preview
                    </div>
                )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div>
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-100 group-hover:text-blue-300 transition-colors">
                        {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
                        {project.description}
                    </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                    {(project.tech_stack ?? []).slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="rounded border border-slate-700/80 bg-[#0b0f17] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 pt-3.5">
                    {project.live_url ? (
                        <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-blue-400 transition hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                        >
                            <span>Live Demo</span>
                            <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                        </a>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Private / On-Prem</span>
                        </span>
                    )}

                    <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0b0f17] px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-blue-500 hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                        <span>Details</span>
                        <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
}
