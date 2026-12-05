import { Link } from '@inertiajs/react';
import { Menu, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portofolio' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            const current = window.scrollY + 240;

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
            const top =
                el.getBoundingClientRect().top + window.scrollY - 84;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <header
            className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
                scrolled || isOpen
                    ? 'border-b border-white/10 bg-[#030014]/80 backdrop-blur-xl'
                    : 'bg-transparent'
            }`}
        >
            <nav
                aria-label="Primary Navigation"
                className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
            >
                <Link
                    href="/"
                    className="group flex cursor-pointer items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg px-1"
                >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#6366f1] to-[#a855f7] text-white shadow-lg shadow-indigo-500/25">
                        <Terminal className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                        Teten.dev
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-8 md:flex">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.href.slice(1);
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href)}
                                className={`relative cursor-pointer py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-slate-300 hover:text-white'
                                }`}
                            >
                                {item.label}
                                <span
                                    className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] transition-transform duration-300 ${
                                        isActive ? 'scale-x-100' : 'scale-x-0'
                                    }`}
                                />
                            </a>
                        );
                    })}
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
                    aria-expanded={isOpen}
                    className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 md:hidden"
                >
                    {isOpen ? (
                        <X className="h-5 w-5" aria-hidden="true" />
                    ) : (
                        <Menu className="h-5 w-5" aria-hidden="true" />
                    )}
                </button>
            </nav>

            {/* Mobile Drawer */}
            {isOpen && (
                <div className="border-t border-white/10 bg-[#030014]/95 px-4 py-4 backdrop-blur-xl md:hidden">
                    <div className="flex flex-col space-y-2">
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
                                    className={`cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                                        isActive
                                            ? 'bg-indigo-500/20 text-white border border-indigo-500/30'
                                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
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
