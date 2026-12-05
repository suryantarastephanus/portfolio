import type { Project } from '@/types/portfolio';
import { Link } from '@inertiajs/react';
import { ArrowRight, ExternalLink, Lock } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f1124]/75 p-5 shadow-xl backdrop-blur-lg transition duration-300 hover:border-indigo-400/40 hover:shadow-[0_12px_40px_rgba(99,102,241,0.18)]">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#6366f1]/10 via-transparent to-[#a855f7]/10 opacity-40 transition-opacity duration-300 group-hover:opacity-80" />

            <div className="relative z-10 flex h-full flex-col">
                <div className="relative aspect-[16/8] overflow-hidden rounded-xl border border-white/10 bg-[#030014]">
                    {project.thumbnail_path ? (
                        <img
                            src={project.thumbnail_path}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center font-mono text-xs text-slate-400">
                            No Preview
                        </div>
                    )}
                    <div className="absolute top-2.5 left-2.5 rounded-full border border-white/15 bg-[#030014]/80 px-2.5 py-1 text-[11px] font-medium text-indigo-200 backdrop-blur-md">
                        {project.category}
                    </div>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between space-y-4">
                    <div>
                        <h3 className="font-display text-lg font-semibold leading-snug bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent">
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
                                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                        {project.live_url ? (
                            <a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-indigo-400 transition hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                            >
                                <span>Live Demo</span>
                                <ExternalLink
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                />
                            </a>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                                <Lock
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                />
                                <span>Private / On-Prem</span>
                            </span>
                        )}

                        <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-indigo-400/40 hover:bg-indigo-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            <span>Details</span>
                            <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}
