import AppLayout from '@/layouts/app-layout';
import type { ContactMessage, PortfolioComment } from '@/types/portfolio';
import { Head, Link, router } from '@inertiajs/react';
import {
    Activity,
    Award,
    CheckCircle2,
    Code2,
    Database,
    ExternalLink,
    Mail,
    MessageSquare,
    Pin,
    Trash2,
} from 'lucide-react';

interface DashboardProps {
    stats: {
        total_users: number;
        total_projects: number;
        total_certificates: number;
        total_comments: number;
        unread_messages: number;
        php_version: string;
        laravel_version: string;
        environment: string;
        neon_last_ping_at: string | null;
        neon_last_ping_latency_ms: number | null;
    };
    messages: ContactMessage[];
    comments: PortfolioComment[];
}

export default function Dashboard({
    stats,
    messages,
    comments,
}: DashboardProps) {
    const breadcrumbs = [{ title: 'Dashboard', href: '/dashboard' }];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Portfolio Admin Dashboard" />

            <div className="flex w-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <Activity className="h-3.5 w-3.5" />
                            <span>
                                Neon DB Keep-Alive:{' '}
                                {stats.neon_last_ping_at
                                    ? `${stats.neon_last_ping_latency_ms ?? '-'} ms`
                                    : 'Active'}
                            </span>
                        </div>
                        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                            Portfolio &amp; Neon Control Center
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Kelola pesan masuk, moderasi komentar publik, dan
                            pantau status Neon PostgreSQL.
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                        <span>Lihat Portofolio</span>
                        <ExternalLink className="h-4 w-4" />
                    </Link>
                </div>

                {/* KPI Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium uppercase">
                                Projects
                            </span>
                            <Code2 className="h-4 w-4" />
                        </div>
                        <p className="mt-2 text-3xl font-bold">
                            {stats.total_projects}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium uppercase">
                                Tracks / Certs
                            </span>
                            <Award className="h-4 w-4" />
                        </div>
                        <p className="mt-2 text-3xl font-bold">
                            {stats.total_certificates}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium uppercase">
                                Unread Messages
                            </span>
                            <Mail className="h-4 w-4" />
                        </div>
                        <p className="mt-2 text-3xl font-bold">
                            {stats.unread_messages}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium uppercase">
                                Neon Ping
                            </span>
                            <Database className="h-4 w-4" />
                        </div>
                        <p className="mt-2 font-mono text-sm font-semibold">
                            {stats.neon_last_ping_at
                                ? new Date(
                                      stats.neon_last_ping_at,
                                  ).toLocaleTimeString('id-ID')
                                : 'Scheduled (4m)'}
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Contact Messages */}
                    <div className="rounded-2xl border bg-card p-6">
                        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                            <Mail className="h-4 w-4" />
                            <span>Contact Messages ({messages.length})</span>
                        </h2>
                        <div className="space-y-3">
                            {messages.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada pesan masuk.
                                </p>
                            ) : (
                                messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className="rounded-xl border p-4"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-sm font-semibold">
                                                    {msg.name}{' '}
                                                    <span className="font-normal text-muted-foreground">
                                                        ({msg.email})
                                                    </span>
                                                </p>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    {msg.message}
                                                </p>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-1">
                                                {!msg.is_read && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.patch(
                                                                `/admin/messages/${msg.id}/read`,
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                        title="Tandai sudah dibaca"
                                                        className="cursor-pointer rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-500/10"
                                                    >
                                                        <CheckCircle2 className="h-4 w-4" />
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        router.delete(
                                                            `/admin/messages/${msg.id}`,
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    title="Hapus pesan"
                                                    className="cursor-pointer rounded-lg p-1.5 text-destructive hover:bg-destructive/10"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Comments Moderation */}
                    <div className="rounded-2xl border bg-card p-6">
                        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                            <MessageSquare className="h-4 w-4" />
                            <span>Comments Moderation ({comments.length})</span>
                        </h2>
                        <div className="space-y-3">
                            {comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="flex items-start justify-between gap-3 rounded-xl border p-4"
                                >
                                    <div>
                                        <p className="text-sm font-semibold">
                                            {comment.author_name}
                                            {comment.is_pinned && (
                                                <span className="ml-2 rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                                                    Pinned
                                                </span>
                                            )}
                                        </p>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {comment.message}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.patch(
                                                    `/admin/comments/${comment.id}/pin`,
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                            title="Pin / Unpin"
                                            className="cursor-pointer rounded-lg p-1.5 text-primary hover:bg-primary/10"
                                        >
                                            <Pin className="h-4 w-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.delete(
                                                    `/admin/comments/${comment.id}`,
                                                    { preserveScroll: true },
                                                )
                                            }
                                            title="Hapus komentar"
                                            className="cursor-pointer rounded-lg p-1.5 text-destructive hover:bg-destructive/10"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
