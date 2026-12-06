import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import DownloadResumeButton from './DownloadResumeButton';

const NAV_ITEMS = [
    { label: 'About', id: 'about', path: '/#about' },
    { label: 'Experience', id: 'experience', path: '/#experience' },
    { label: 'Work', id: 'impact', path: '/#impact' },
    { label: 'Education', id: 'education', path: '/#education' },
    { label: 'Contact', id: 'contact', path: '/#contact' }
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);

            if (location.pathname !== '/') return;

            const sectionIds = ['about', 'experience', 'impact', 'education', 'contact'];
            let current = '';
            const offset = window.innerHeight * 0.35;

            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= offset && rect.bottom > 100) {
                        current = id;
                    }
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    useEffect(() => {
        setIsOpen(false);
        if (location.pathname.startsWith('/projects') || location.pathname.startsWith('/writing')) {
            setActiveSection('impact');
        } else {
            setActiveSection('');
        }
    }, [location]);

    const isItemActive = (item) => activeSection === item.id;

    return (
        <nav
            data-scrolled={scrolled ? 'true' : 'false'}
            className={`fixed top-0 left-0 w-full z-50 border-b transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled || isOpen
                    ? 'bg-[var(--bg)]/95 backdrop-blur-md border-[var(--hairline)]'
                    : 'bg-transparent border-transparent'
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
                <Link
                    to="/"
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setIsOpen(false);
                    }}
                    className="font-medium text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-150"
                >
                    dontula
                </Link>

                <div className="flex items-center gap-6">
                    <ul className="hidden md:flex items-center gap-1">
                        {NAV_ITEMS.map((item) => {
                            const active = isItemActive(item);
                            return (
                                <li key={item.label}>
                                    <Link
                                        to={item.path}
                                        className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-150 ${
                                            active
                                                ? 'text-[var(--text-primary)] bg-[var(--raised)] font-medium'
                                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex items-center gap-2">
                        <div className="hidden md:block">
                            <DownloadResumeButton variant="nav" />
                        </div>

                        <button
                            type="button"
                            className="md:hidden w-10 h-10 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                        >
                            {isOpen ? <X className="w-4 h-4" strokeWidth={1.5} /> : <Menu className="w-4 h-4" strokeWidth={1.5} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <>
                    <div
                        className="md:hidden fixed inset-0 top-16 bg-[#0b0d14]/70 backdrop-blur-[2px] -z-10"
                        onClick={() => setIsOpen(false)}
                        aria-hidden="true"
                    />
                    <div
                        id="mobile-menu"
                        className="md:hidden bg-[var(--surface)] border-t border-[var(--hairline)] shadow-2xl"
                    >
                        <ul className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.path}
                                        className={`flex items-center min-h-[44px] px-3 rounded-lg text-base transition-colors ${
                                            isItemActive(item)
                                                ? 'text-[var(--text-primary)] bg-[var(--raised)] font-medium'
                                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                        }`}
                                        onClick={() => {
                                            const targetHash = `#${item.id}`;
                                            if (location.hash === targetHash) {
                                                const element = document.querySelector(targetHash);
                                                if (element) {
                                                    setTimeout(() => {
                                                        element.scrollIntoView({ behavior: 'smooth' });
                                                    }, 50);
                                                }
                                            }
                                            setIsOpen(false);
                                        }}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-3 mt-2 border-t border-[var(--hairline)]">
                                <DownloadResumeButton variant="nav" className="w-full h-11 text-sm" />
                            </li>
                        </ul>
                    </div>
                </>
            )}
        </nav>
    );
};

export default Navbar;
