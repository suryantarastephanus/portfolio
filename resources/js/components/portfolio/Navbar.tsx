import { Link } from '@inertiajs/react';
import { Menu, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
    { href: '#home', label: 'Inspector' },
    { href: '#about', label: 'Method' },
    { href: '#portfolio', label: 'Systems' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 16);
            const current = window.scrollY + 220;

            for (const item of NAV_ITEMS) {
                const id = item.href.slice(1);
                const el = document.getElementById(id);
                if (el) {
                    const top = el.offsetTop;
                    const bottom = top + el.offsetHeight;
                    if (current >= top && current < bottom) {
                        setActiveSection(id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string,
    ) => {
        e.preventDefault();
        setIsOpen(false);
        const el = document.querySelector(href);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <header
            className={`fixed top-0 right-0 left-0 z-50 border-b transition-colors duration-200 ${
                scrolled || isOpen
                    ? 'border-slate-800 bg-[#0b0f17]/95 backdrop-blur-md'
                    : 'border-slate-800/60 bg-[#0b0f17]/80 backdrop-blur-sm'
            }`}
        >
            <nav
                aria-label="Primary Navigation"
                className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
            >
                <Link
                    href="/"
                    className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-700 bg-[#111622] text-blue-400">
                        <Terminal className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight text-slate-100">
                        Teten.dev
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-7 md:flex">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.href.slice(1);
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href)}
                                className={`relative cursor-pointer py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded ${
                                    isActive
                                        ? 'text-slate-100'
                                        : 'text-slate-400 hover:text-slate-100'
                                }`}
                            >
                                {item.label}
                                <span
                                    className={`absolute bottom-0 left-0 h-0.5 w-full bg-blue-500 transition-transform duration-200 ${
                                        isActive ? 'scale-x-100' : 'scale-x-0'
                                    }`}
                                />
                            </a>
                        );
                    })}
                </div>

                {/* Live Telemetry Pill + Mobile Toggle */}
                <div className="flex items-center gap-3">
                    <span className="hidden items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-400 sm:inline-flex">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>5 SYSTEMS LIVE</span>
                    </span>

                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
                        aria-expanded={isOpen}
                        className="inline-flex cursor-pointer items-center justify-center rounded-md border border-slate-800 bg-[#111622] p-2 text-slate-300 transition hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden"
                    >
                        {isOpen ? (
                            <X className="h-5 w-5" aria-hidden="true" />
                        ) : (
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            {isOpen && (
                <div className="border-t border-slate-800 bg-[#0b0f17] px-4 py-3 md:hidden">
                    <div className="flex flex-col space-y-1">
                        {NAV_ITEMS.map((item) => {
                            const isActive =
                                activeSection === item.href.slice(1);
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={(e) =>
                                        scrollToSection(e, item.href)
                                    }
                                    className={`cursor-pointer rounded-md px-3 py-2 text-sm font-medium transition ${
                                        isActive
                                            ? 'border border-blue-500/30 bg-blue-500/10 text-white'
                                            : 'text-slate-300 hover:bg-[#111622] hover:text-white'
                                    }`}
                                >
                                    {item.label}
                                </a>
                            );
                        })}
                    </div>
                </div>
            )}
        </header>
    );
}
