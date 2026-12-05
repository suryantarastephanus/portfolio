export default function Footer() {
    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#030014]/80 py-8 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 lg:px-8">
                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()} Suryantara Stephanus (Teten).
                    Built with Laravel 13, Inertia v3, React 19 &amp; Neon
                    PostgreSQL.
                </p>
                <span className="font-mono text-xs text-indigo-300/80">
                    Vibe Coding · QA Engineering · Hosting Technology
                </span>
            </div>
        </footer>
    );
}
