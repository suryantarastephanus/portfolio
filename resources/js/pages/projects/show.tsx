import AnimatedBackground from '@/components/portfolio/AnimatedBackground';
import Footer from '@/components/portfolio/Footer';
import SeoHead from '@/components/SeoHead';
import type { Project, ProjectScreenshot } from '@/types/portfolio';
import { Link } from '@inertiajs/react';
import * as Dialog from '@radix-ui/react-dialog';
import {
    ArrowLeft,
    CheckCircle2,
    ChevronRight,
    Code2,
    ExternalLink,
    Github,
    Images,
    Layers,
    Maximize2,
    PlayCircle,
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

    const seoDescription = (() => {
        const raw = project.subtitle
            ? `${project.subtitle} — ${project.description}`
            : project.description;
        return raw.length > 157 ? `${raw.slice(0, 154).trimEnd()}...` : raw;
    })();

    const seoKeywords = [
        project.title,
        project.category,
        ...(project.tech_stack ?? []),
        'Teten.dev',
        'Portfolio',
    ]
        .filter(Boolean)
        .join(', ');

    return (
        <div className="portfolio-shell relative min-h-screen overflow-x-hidden">
            <SeoHead
                title={`${project.title} — Teten.dev`}
                description={seoDescription}
                keywords={seoKeywords}
                ogType="article"
                ogImage={project.thumbnail_path ?? undefined}
            />
            <AnimatedBackground />

            <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
                {/* Breadcrumb */}
                <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
                    <Link
                        href="/"
                        className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-[#111622] px-3.5 py-2 font-medium text-slate-200 transition hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Back</span>
                    </Link>
                    <div className="flex min-w-0 flex-1 items-center gap-1.5 font-mono text-xs text-slate-400">
                        <span className="shrink-0">Systems</span>
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate font-semibold text-slate-200">
                            {project.title}
                        </span>
                    </div>
                </div>

                {/* Top 2-Column Overview */}
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-6">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded border border-slate-700 bg-[#111622] px-2.5 py-1 font-mono text-xs font-medium text-slate-300">
                                {project.category}
                            </span>
                            <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-400">
                                {project.status}
                            </span>
                        </div>

                        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:leading-[1.08]">
                            {project.title}
                        </h1>

                        <div className="h-0.5 w-16 bg-blue-500" />

                        {project.subtitle && (
                            <p className="text-sm font-medium text-blue-300 sm:text-base">
                                {project.subtitle}
                            </p>
                        )}

                        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                            {project.description}
                        </p>

                        {/* Tabular Stats */}
                        <div className="grid grid-cols-2 divide-x divide-slate-800 rounded-xl border border-slate-800 bg-[#111622]">
                            <div className="flex items-center gap-3 p-4">
                                <Code2
                                    className="h-5 w-5 text-blue-400"
                                    aria-hidden="true"
                                />
                                <div>
                                    <div className="font-display text-2xl font-bold text-slate-50 tabular-nums">
                                        {(project.tech_stack ?? []).length}
                                    </div>
                                    <div className="font-mono text-[11px] text-slate-400 uppercase">
                                        Technologies
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4">
                                <Layers
                                    className="h-5 w-5 text-emerald-400"
                                    aria-hidden="true"
                                />
                                <div>
                                    <div className="font-display text-2xl font-bold text-slate-50 tabular-nums">
                                        {(project.features ?? []).length}
                                    </div>
                                    <div className="font-mono text-[11px] text-slate-400 uppercase">
                                        Key Features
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
                                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-[#111622] px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-[#161d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                            <h2 className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                Technologies Used
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {(project.tech_stack ?? []).map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded border border-slate-700 bg-[#111622] px-3 py-1 font-mono text-xs text-slate-200"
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
                            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#111622] p-2">
                                <img
                                    src={project.thumbnail_path}
                                    alt={project.title}
                                    className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                                />
                            </div>
                        )}

                        <div className="rounded-xl border border-slate-800 bg-[#111622] p-6">
                            <h2 className="mb-4 font-display text-lg font-bold text-slate-100">
                                Verified Capabilities
                            </h2>
                            <ul className="space-y-3">
                                {(project.features ?? []).map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-3 text-sm text-slate-300"
                                    >
                                        <CheckCircle2
                                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                                            aria-hidden="true"
                                        />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Lightweight Demo Video */}
                {project.video_path && (
                    <section className="mt-16 border-t border-slate-800 pt-10">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <PlayCircle
                                    className="h-5 w-5 text-blue-400"
                                    aria-hidden="true"
                                />
                                <h2 className="font-display text-2xl font-bold text-slate-50">
                                    Automation Workflow Demo
                                </h2>
                            </div>
                            <span className="rounded border border-slate-700 bg-[#111622] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                                2x Speed · Sensitive Data Blurred · Bandwidth-Optimized
                            </span>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#111622] p-3">
                            <video
                                src={project.video_path}
                                poster={project.thumbnail_path ?? undefined}
                                controls
                                preload="metadata"
                                playsInline
                                className="w-full rounded-lg border border-slate-800 bg-[#0b0f17]"
                            />
                        </div>
                    </section>
                )}

                {/* Interactive Multi-Role Screenshot Gallery */}
                {screenshots.length > 0 && (
                    <section className="mt-16 border-t border-slate-800 pt-10">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <Images
                                    className="h-5 w-5 text-blue-400"
                                    aria-hidden="true"
                                />
                                <h2 className="font-display text-2xl font-bold text-slate-50">
                                    Screenshot Plates ({screenshots.length})
                                </h2>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {roles.map((role) => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => setActiveRole(role)}
                                        className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                                            activeRole === role
                                                ? 'bg-blue-600 text-white'
                                                : 'border border-slate-700 bg-[#111622] text-slate-300 hover:border-slate-500 hover:text-white'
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
                                    className="group cursor-pointer overflow-hidden rounded-xl border border-slate-800 bg-[#111622] p-3 text-left transition hover:border-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-slate-800 bg-[#0b0f17]">
                                        <img
                                            src={shot.src}
                                            alt={shot.label}
                                            loading="lazy"
                                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                        <span className="absolute right-2.5 bottom-2.5 rounded border border-slate-700 bg-[#0b0f17]/90 p-1.5 text-white opacity-0 transition group-hover:opacity-100">
                                            <Maximize2
                                                className="h-3.5 w-3.5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between gap-2">
                                        <span className="truncate text-sm font-semibold text-slate-100">
                                            {shot.label}
                                        </span>
                                        <span className="shrink-0 rounded border border-slate-700 bg-[#0b0f17] px-2 py-0.5 font-mono text-[10px] text-blue-300">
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
                    <section className="mt-16 border-t border-slate-800 pt-10">
                        <h2 className="mb-6 font-display text-xl font-bold text-slate-100">
                            Other Systems
                        </h2>
                        <div className="grid gap-5 sm:grid-cols-3">
                            {relatedProjects.map((rel) => (
                                <Link
                                    key={rel.id}
                                    href={`/projects/${rel.slug}`}
                                    className="group cursor-pointer rounded-xl border border-slate-800 bg-[#111622] p-4 transition hover:border-slate-600"
                                >
                                    {rel.thumbnail_path && (
                                        <img
                                            src={rel.thumbnail_path}
                                            alt={rel.title}
                                            loading="lazy"
                                            className="aspect-[16/9] w-full rounded-lg border border-slate-800 object-cover object-top"
                                        />
                                    )}
                                    <p className="mt-3 font-display text-sm font-bold text-slate-100 group-hover:text-blue-300">
                                        {rel.title}
                                    </p>
                                    <p className="mt-0.5 font-mono text-xs text-slate-400">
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
                    <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-700 bg-[#111622] p-4 shadow-2xl focus:outline-none">
                        {lightboxItem && (
                            <>
                                <div className="mb-3 flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
                                    <div>
                                        <Dialog.Title className="font-display text-base font-bold text-white">
                                            {lightboxItem.label}
                                        </Dialog.Title>
                                        <Dialog.Description className="font-mono text-xs text-blue-300">
                                            Role: {lightboxItem.role}
                                        </Dialog.Description>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            aria-label="Tutup preview"
                                            className="cursor-pointer rounded-lg border border-slate-700 bg-[#0b0f17] p-2 text-slate-300 hover:border-slate-500 hover:text-white"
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
                                    className="max-h-[78vh] w-full rounded-lg bg-[#0b0f17] object-contain"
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
