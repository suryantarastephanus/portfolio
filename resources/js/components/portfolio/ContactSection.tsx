import type { PortfolioComment } from '@/types/portfolio';
import { useForm } from '@inertiajs/react';
import {
    CheckCircle2,
    Mail,
    MessageSquare,
    Pin,
    Send,
    User,
} from 'lucide-react';
import { toast } from 'sonner';

interface ContactSectionProps {
    comments: PortfolioComment[];
}

export default function ContactSection({ comments }: ContactSectionProps) {
    const contactForm = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const commentForm = useForm({
        author_name: '',
        message: '',
    });

    const submitContact = (e: React.FormEvent) => {
        e.preventDefault();
        contactForm.post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                contactForm.reset();
                toast.success('Pesan terkirim! Terima kasih sudah menghubungi.');
            },
        });
    };

    const submitComment = (e: React.FormEvent) => {
        e.preventDefault();
        commentForm.post('/comments', {
            preserveScroll: true,
            onSuccess: () => {
                commentForm.reset();
                toast.success('Komentar berhasil dipublikasikan.');
            },
        });
    };

    return (
        <section id="contact" className="relative py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent sm:text-4xl">
                        Contact &amp; Discussion
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                        Punya kebutuhan sistem, konsultasi QA, atau kolaborasi?
                        Kirim pesan langsung atau tinggalkan catatan di papan
                        komentar.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Contact Form */}
                    <div className="rounded-2xl border border-white/10 bg-[#0f1124]/80 p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                                <Mail className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="font-display text-xl font-bold text-white">
                                    Get in Touch
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Tersimpan langsung ke Neon PostgreSQL
                                </p>
                            </div>
                        </div>

                        <form onSubmit={submitContact} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="mb-1.5 block text-xs font-medium text-slate-300"
                                >
                                    Nama
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    required
                                    value={contactForm.data.name}
                                    onChange={(e) =>
                                        contactForm.setData(
                                            'name',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Nama lengkap Anda"
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
                                />
                                {contactForm.errors.name && (
                                    <p className="mt-1 text-xs text-rose-400">
                                        {contactForm.errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className="mb-1.5 block text-xs font-medium text-slate-300"
                                >
                                    Email
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    required
                                    value={contactForm.data.email}
                                    onChange={(e) =>
                                        contactForm.setData(
                                            'email',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="nama@perusahaan.com"
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
                                />
                                {contactForm.errors.email && (
                                    <p className="mt-1 text-xs text-rose-400">
                                        {contactForm.errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-1.5 block text-xs font-medium text-slate-300"
                                >
                                    Pesan
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={4}
                                    required
                                    value={contactForm.data.message}
                                    onChange={(e) =>
                                        contactForm.setData(
                                            'message',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Ceritakan kebutuhan proyek Anda..."
                                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
                                />
                                {contactForm.errors.message && (
                                    <p className="mt-1 text-xs text-rose-400">
                                        {contactForm.errors.message}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={contactForm.processing}
                                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                            >
                                <Send className="h-4 w-4" aria-hidden="true" />
                                <span>
                                    {contactForm.processing
                                        ? 'Mengirim...'
                                        : 'Send Message'}
                                </span>
                            </button>

                            {contactForm.recentlySuccessful && (
                                <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                                    <CheckCircle2
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                    <span>Pesan berhasil disimpan.</span>
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Comments Board */}
                    <div className="rounded-2xl border border-white/10 bg-[#0f1124]/80 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
                        <div className="mb-6 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                                    <MessageSquare
                                        className="h-5 w-5"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-bold text-white">
                                        Comments ({comments.length})
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Diskusi &amp; feedback pengunjung
                                    </p>
                                </div>
                            </div>
                        </div>

                        <form
                            onSubmit={submitComment}
                            className="mb-6 space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="sm:col-span-1">
                                    <label
                                        htmlFor="comment-author"
                                        className="sr-only"
                                    >
                                        Nama
                                    </label>
                                    <input
                                        id="comment-author"
                                        type="text"
                                        required
                                        value={commentForm.data.author_name}
                                        onChange={(e) =>
                                            commentForm.setData(
                                                'author_name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Nama Anda"
                                        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="comment-message"
                                        className="sr-only"
                                    >
                                        Komentar
                                    </label>
                                    <input
                                        id="comment-message"
                                        type="text"
                                        required
                                        value={commentForm.data.message}
                                        onChange={(e) =>
                                            commentForm.setData(
                                                'message',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Tulis komentar atau feedback..."
                                        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={commentForm.processing}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/20 px-4 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/30 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                                >
                                    <Send
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                    <span>Post Comment</span>
                                </button>
                            </div>
                        </form>

                        <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
                            {comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className={`rounded-xl border p-4 transition ${
                                        comment.is_pinned
                                            ? 'border-indigo-400/35 bg-indigo-500/10'
                                            : 'border-white/10 bg-white/[0.03]'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-indigo-300">
                                                <User
                                                    className="h-3.5 w-3.5"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                            <span className="font-display text-sm font-semibold text-white">
                                                {comment.author_name}
                                            </span>
                                            {comment.is_pinned && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/25 px-2 py-0.5 text-[10px] font-semibold text-indigo-200">
                                                    <Pin
                                                        className="h-2.5 w-2.5"
                                                        aria-hidden="true"
                                                    />
                                                    Pinned
                                                </span>
                                            )}
                                        </div>
                                        <span className="font-mono text-[11px] text-slate-400">
                                            {new Date(
                                                comment.created_at,
                                            ).toLocaleDateString('id-ID')}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                        {comment.message}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
