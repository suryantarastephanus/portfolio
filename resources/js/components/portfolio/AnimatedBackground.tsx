export default function AnimatedBackground() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
            <div className="animate-pf-blob absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#6366f1]/25 blur-[110px] sm:h-[420px] sm:w-[420px]" />
            <div
                className="animate-pf-blob absolute top-1/3 -right-28 h-80 w-80 rounded-full bg-[#a855f7]/20 blur-[120px] sm:h-[440px] sm:w-[440px]"
                style={{ animationDelay: '3s' }}
            />
            <div
                className="animate-pf-blob absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-indigo-500/15 blur-[120px] sm:h-96 sm:w-96"
                style={{ animationDelay: '6s' }}
            />
            <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />
        </div>
    );
}
