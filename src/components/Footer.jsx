import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
    const location = useLocation();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const footerLinks = [
        { name: 'About', to: 'about', type: 'scroll' },
        { name: 'Experience', to: 'experience', type: 'scroll' },
        { name: 'Work', to: 'impact', type: 'scroll' },
        { name: 'Now', to: '/now', type: 'router' },
        { name: 'Education', to: 'education', type: 'scroll' },
    ];

    return (
        <footer className="bg-[var(--bg)] border-t border-[var(--hairline)] pt-12 sm:pt-16 pb-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 mb-12 sm:mb-14">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-6">
                        <div className="text-base font-medium text-[var(--text-primary)] mb-3">
                            dontula
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] mb-6 max-w-sm leading-relaxed">
                            Designing production AI systems, distributed cloud platforms, and global engineering teams.
                        </p>
                        <a
                            href="https://www.linkedin.com/in/kaushaldontula/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--raised)] transition-colors duration-150"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                        </a>
                    </div>

                    {/* Navigation Column */}
                    <div className="col-span-1 md:col-span-3">
                        <h3 className="text-xs font-mono text-[var(--text-muted)] mb-4">Navigation</h3>
                        <ul className="space-y-2.5">
                            {footerLinks.map(link => (
                                <li key={link.name}>
                                    {link.type === 'scroll' ? (
                                        location.pathname === '/' ? (
                                            <a
                                                href={`#${link.to}`}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    document.getElementById(link.to)?.scrollIntoView({ behavior: 'smooth' });
                                                }}
                                                className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors duration-150 block py-0.5"
                                            >
                                                {link.name}
                                            </a>
                                        ) : (
                                            <RouterLink
                                                to={`/#${link.to}`}
                                                className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 block py-0.5"
                                            >
                                                {link.name}
                                            </RouterLink>
                                        )
                                    ) : (
                                        <RouterLink
                                            to={link.to}
                                            className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 block py-0.5"
                                        >
                                            {link.name}
                                        </RouterLink>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Status / Location Column */}
                    <div className="col-span-1 md:col-span-3">
                        <h3 className="text-xs font-mono text-[var(--text-muted)] mb-4">Status</h3>
                        <div className="flex items-start gap-2 mb-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--positive)] shrink-0" />
                            <span className="text-sm text-[var(--text-secondary)]">
                                Open to Engineering Leadership &amp; Product roles
                            </span>
                        </div>
                        <p className="text-xs font-mono text-[var(--text-muted)]">
                            Tampa, FL
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-[var(--text-muted)]">
                        © {new Date().getFullYear()} Kaushal Dontula. All rights reserved.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--hairline-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--raised)] transition-colors duration-150 cursor-pointer"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
