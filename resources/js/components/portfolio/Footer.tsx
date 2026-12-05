import type { AppVersion } from '@/types/portfolio';
import { usePage } from '@inertiajs/react';
import * as Dialog from '@radix-ui/react-dialog';
import { History, Tag, X } from 'lucide-react';

export default function Footer() {
    const { appVersion } = usePage<{ appVersion?: AppVersion }>().props;
    const versionLabel = appVersion?.current
        ? `v${appVersion.current}`
        : 'v1.0.0';

    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#030014]/80 py-8 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 lg:px-8">
                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()} Suryantara Stephanus (Teten).
                    Built with Laravel 13, Inertia v3, React 19 &amp; Neon
                    PostgreSQL.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="font-mono text-xs text-indigo-300/80">
                        Vibe Coding · QA Engineering · Hosting Technology
                    </span>

                    <Dialog.Root>
                        <Dialog.Trigger asChild>
                            <button
                                type="button"
                                aria-label={`Lihat riwayat rilis ${versionLabel}`}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-200 transition hover:border-indigo-400/60 hover:bg-indigo-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                            >
                                <Tag className="h-3 w-3" aria-hidden="true" />
                                <span>{versionLabel}</span>
                            </button>
                        </Dialog.Trigger>

                        <Dialog.Portal>
                            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
                            <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[85vh] w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/15 bg-[#0f1124] p-6 text-slate-100 shadow-2xl focus:outline-none">
                                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="rounded-lg bg-indigo-500/20 p-2 text-indigo-300">
                                            <History
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div>
                                            <Dialog.Title className="font-display text-lg font-bold text-white">
                                                Riwayat Rilis (Changelog)
                                            </Dialog.Title>
                                            <Dialog.Description className="text-xs text-slate-400">
                                                Versi aktif: {versionLabel} (
                                                {appVersion?.released_at ??
                                                    '2026-12-05'}
                                                )
                                            </Dialog.Description>
                                        </div>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            aria-label="Tutup riwayat rilis"
                                            className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                                        >
                                            <X
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                <div className="space-y-4">
                                    {(appVersion?.changelog ?? []).map(
                                        (release) => (
                                            <div
                                                key={release.version}
                                                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="rounded-md bg-indigo-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-200">
                                                        v{release.version}
                                                    </span>
                                                    <span className="font-mono text-xs text-slate-400">
                                                        {release.date}
                                                    </span>
                                                </div>
                                                <h3 className="mt-2 font-display text-sm font-semibold text-white">
                                                    {release.title}
                                                </h3>
                                                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                                                    {release.changes.map(
                                                        (item) => (
                                                            <li
                                                                key={item}
                                                                className="flex items-start gap-2"
                                                            >
                                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                                                                <span>
                                                                    {item}
                                                                </span>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </Dialog.Content>
                        </Dialog.Portal>
                    </Dialog.Root>
                </div>
            </div>
        </footer>
    );
}
