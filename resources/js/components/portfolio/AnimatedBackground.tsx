export default function AnimatedBackground() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
            {/* Subtle top instrument ambient wash */}
            <div
                className="absolute inset-x-0 top-0 h-[420px]"
                style={{
                    background:
                        'radial-gradient(65% 100% at 50% 0%, rgba(59, 130, 246, 0.08) 0%, rgba(11, 15, 23, 0) 100%)',
                }}
            />
            {/* Hairline technical drafting grid */}
            <div
                className="absolute inset-0 opacity-[0.045]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
                    backgroundSize: '64px 64px',
                }}
            />
        </div>
    );
}
