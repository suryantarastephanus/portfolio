import AnimatedBackground from '@/components/portfolio/AnimatedBackground';
import Footer from '@/components/portfolio/Footer';
import type { Project, ProjectScreenshot } from '@/types/portfolio';
import { Head, Link } from '@inertiajs/react';
import * as Dialog from '@radix-ui/react-dialog';
import {
    ArrowLeft,
    ChevronRight,
    Code2,
    ExternalLink,
    Github,
    Images,
    Layers,
    Maximize2,
    Sparkles,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';

interface ProjectShowProps {
    project: Project;
    relatedProjects: Pick<
        Project,
        'id' | 'slug' | 'title' | 'category' | 'thumbnail_path' | 'status'
    >[];
}

export default function ProjectShow({
    project,
    relatedProjects,
}: ProjectShowProps) {
    const screenshots = useMemo(
        () => project.screenshots ?? [],
        [project.screenshots],
    );
    const roles = useMemo(() => {
        const unique = Array.from(new Set(screenshots.map((s) => s.role)));
        return ['All', ...unique];
    }, [screenshots]);

    const [activeRole, setActiveRole] = useState('All');
    const [lightboxItem, setLightboxItem] =
        useState<ProjectScreenshot | null>(null);

    const filteredScreenshots = useMemo(() => {
        if (activeRole === 'All') {
            return screenshots;
        }
        return screenshots.filter((s) => s.role === activeRole);
    }, [activeRole, screenshots]);

    return (
        <div className="portfolio-shell relative min-h-screen overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
            <Head title={`${project.title} — Teten.dev`} />
            <AnimatedBackground />

            <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
                {/* Breadcrumb */}
                <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
                    <Link
                        href="/"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 font-medium text-slate-200 backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Back</span>
                    </Link>
                    <div className="flex items-center gap-1.5 text-slate-400">
                        <span>Projects</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        <span className="truncate font-medium text-white">
                            {project.title}
                        </span>
                    </div>
                </div>

                {/* Top 2-Column Overview */}
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-6">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200">
                                {project.category}
                            </span>
                            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                                {project.status}
                            </span>
                        </div>

                        <h1 className="font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent sm:text-5xl lg:leading-[1.1]">
                            {project.title}
                        </h1>

                        <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7]" />

                        {project.subtitle && (
                            <p className="text-sm font-medium text-indigo-200/90 sm:text-base">
                                {project.subtitle}
                            </p>
                        )}

                        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                            {project.description}
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#0f1124]/80 p-4 backdrop-blur-lg">
                            <div className="flex items-center gap-3 rounded-xl border border-indigo-500/20 bg-white/5 p-3">
                                <div className="rounded-lg bg-indigo-500/20 p-2 text-indigo-300">
                                    <Code2
                                        className="h-5 w-5"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div>
                                    <div className="font-display text-xl font-bold text-white">
                                        {(project.tech_stack ?? []).length}
                                    </div>
                                    <div className="text-xs text-slate-400">
                                        Total Teknologi
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl border border-purple-500/20 bg-white/5 p-3">
                                <div className="rounded-lg bg-purple-500/20 p-2 text-purple-300">
                                    <Layers
                                        className="h-5 w-5"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div>
                                    <div className="font-display text-xl font-bold text-white">
                                        {(project.features ?? []).length}
                                    </div>
                                    <div className="text-xs text-slate-400">
                                        Fitur Utama
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-3">
                            {project.live_url && (
                                <a
                                    href={project.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                                >
                                    <ExternalLink
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                    <span>Live Demo</span>
                                </a>
                            )}
                            {project.repo_url && (
                                <a
                                    href={project.repo_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-purple-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                                >
                                    <Github
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                    <span>Repository</span>
                                </a>
                            )}
                        </div>

                        {/* Tech Stack Badges */}
                        <div>
                            <h2 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-white">
                                <Code2
                                    className="h-4 w-4 text-indigo-400"
                                    aria-hidden="true"
                                />
                                <span>Technologies Used</span>
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {(project.tech_stack ?? []).map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Hero Image + Key Features */}
                    <div className="space-y-6 lg:col-span-6">
                        {project.thumbnail_path && (
                            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f1124]/80 p-2 shadow-2xl backdrop-blur-xl">
                                <img
                                    src={project.thumbnail_path}
                                    alt={project.title}
                                    className="aspect-[16/10] w-full rounded-xl object-cover object-top"
                                />
                            </div>
                        )}

                        <div className="rounded-2xl border border-white/10 bg-[#0f1124]/75 p-6 backdrop-blur-lg">
                            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-white">
                                <Sparkles
                                    className="h-4 w-4 text-amber-400"
                                    aria-hidden="true"
                                />
                                <span>Key Features</span>
                            </h2>
                            <ul className="space-y-3">
                                {(project.features ?? []).map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-3 text-sm text-slate-300"
                                    >
                                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7]" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Interactive Multi-Role Screenshot Gallery */}
                {screenshots.length > 0 && (
                    <section className="mt-16">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <Images
                                    className="h-5 w-5 text-indigo-400"
                                    aria-hidden="true"
                                />
                                <h2 className="font-display text-2xl font-bold text-white">
                                    Screenshot Gallery ({screenshots.length})
                                </h2>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {roles.map((role) => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => setActiveRole(role)}
                                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                                            activeRole === role
                                                ? 'bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white'
                                                : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                                        }`}
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredScreenshots.map((shot) => (
                                <button
                                    key={shot.src}
                                    type="button"
                                    onClick={() => setLightboxItem(shot)}
                                    className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0f1124]/75 p-3 text-left transition hover:border-indigo-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#030014]">
                                        <img
                                            src={shot.src}
                                            alt={shot.label}
                                            loading="lazy"
                                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute right-2.5 bottom-2.5 rounded-lg bg-[#030014]/80 p-1.5 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                                            <Maximize2
                                                className="h-3.5 w-3.5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between gap-2">
                                        <span className="truncate text-sm font-medium text-white">
                                            {shot.label}
                                        </span>
                                        <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-indigo-200">
                                            {shot.role}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                {/* Related Projects */}
                {relatedProjects.length > 0 && (
                    <section className="mt-16 border-t border-white/10 pt-10">
                        <h2 className="mb-6 font-display text-xl font-bold text-white">
                            Other Projects
                        </h2>
                        <div className="grid gap-5 sm:grid-cols-3">
                            {relatedProjects.map((rel) => (
                                <Link
                                    key={rel.id}
                                    href={`/projects/${rel.slug}`}
                                    className="group cursor-pointer rounded-2xl border border-white/10 bg-[#0f1124]/75 p-4 transition hover:border-indigo-400/40"
                                >
                                    {rel.thumbnail_path && (
                                        <img
                                            src={rel.thumbnail_path}
                                            alt={rel.title}
                                            loading="lazy"
                                            className="aspect-[16/9] w-full rounded-xl object-cover object-top"
                                        />
                                    )}
                                    <p className="mt-3 font-display text-sm font-semibold text-white group-hover:text-indigo-300">
                                        {rel.title}
                                    </p>
                                    <p className="mt-0.5 text-xs text-slate-400">
                                        {rel.category}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            {/* Lightbox Dialog */}
            <Dialog.Root
                open={lightboxItem !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setLightboxItem(null);
                    }
                }}
            >
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-[#0f1124] p-4 shadow-2xl focus:outline-none">
                        {lightboxItem && (
                            <>
                                <div className="mb-3 flex items-center justify-between gap-4">
                                    <div>
                                        <Dialog.Title className="font-display text-base font-semibold text-white">
                                            {lightboxItem.label}
                                        </Dialog.Title>
                                        <Dialog.Description className="text-xs text-indigo-300">
                                            Role: {lightboxItem.role}
                                        </Dialog.Description>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            aria-label="Tutup preview"
                                            className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                                        >
                                            <X
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </Dialog.Close>
                                </div>
                                <img
                                    src={lightboxItem.src}
                                    alt={lightboxItem.label}
                                    className="max-h-[78vh] w-full rounded-xl object-contain bg-[#030014]"
                                />
                            </>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>

            <Footer />
        </div>
    );
}
