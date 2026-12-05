import type { AppVersion } from '@/types/portfolio';
import { usePage } from '@inertiajs/react';
import * as Dialog from '@radix-ui/react-dialog';
import { History, Tag, X } from 'lucide-react';

export default function Footer() {
    const { appVersion } = usePage<{ appVersion?: AppVersion }>().props;
    const versionLabel = appVersion?.current
        ? `v${appVersion.current}`
        : 'v1.1.0';

    return (
        <footer className="relative z-10 border-t border-slate-800 bg-[#0b0f17] py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 lg:px-8">
                <div className="flex items-center gap-2.5">
                    <img
                        src="/favicon.svg"
                        alt="Teten.dev Logo"
                        className="h-5 w-5 rounded"
                    />
                    <p className="text-xs text-slate-400">
                        © {new Date().getFullYear()} Suryantara Stephanus
                        (Teten). Built with Laravel 13, Inertia v3, React 19
                        &amp; Neon PostgreSQL.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="font-mono text-xs text-slate-400">
                        Vibe Coding · QA Engineering · Hosting Technology
                    </span>

                    <Dialog.Root>
                        <Dialog.Trigger asChild>
                            <button
                                type="button"
                                aria-label={`Lihat riwayat rilis ${versionLabel}`}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-[#111622] px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                                <Tag className="h-3 w-3 text-blue-400" aria-hidden="true" />
                                <span>{versionLabel}</span>
                            </button>
                        </Dialog.Trigger>

                        <Dialog.Portal>
                            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
                            <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[85vh] w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-slate-700 bg-[#111622] p-6 text-slate-100 shadow-2xl focus:outline-none">
                                <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="rounded-lg border border-slate-700 bg-[#0b0f17] p-2 text-blue-400">
                                            <History
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div>
                                            <Dialog.Title className="font-display text-lg font-bold text-white">
                                                Riwayat Rilis (Changelog)
                                            </Dialog.Title>
                                            <Dialog.Description className="font-mono text-xs text-slate-400">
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
                                            className="cursor-pointer rounded-lg border border-slate-700 bg-[#0b0f17] p-2 text-slate-300 hover:border-slate-500 hover:text-white"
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
                                                className="rounded-lg border border-slate-800 bg-[#0b0f17] p-4"
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="rounded border border-blue-500/30 bg-blue-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-blue-300">
                                                        v{release.version}
                                                    </span>
                                                    <span className="font-mono text-xs text-slate-400">
                                                        {release.date}
                                                    </span>
                                                </div>
                                                <h3 className="mt-2 font-display text-sm font-bold text-slate-100">
                                                    {release.title}
                                                </h3>
                                                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                                                    {release.changes.map(
                                                        (item) => (
                                                            <li
                                                                key={item}
                                                                className="flex items-start gap-2"
                                                            >
                                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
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
