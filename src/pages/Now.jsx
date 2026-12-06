import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { nowData } from '../data/now';

const Now = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pt-20 sm:pt-24 pb-16 sm:pb-24">
            <SEO
                title="Now | What I'm Doing"
                description={`What Kaushal Dontula is focused on right now: ${nowData.sections[0].items[0].text}`}
                url="/now"
            />

            <section className="px-4 sm:px-6">
                <div className="max-w-3xl mx-auto">
                    <header className="pb-10 mb-12 border-b border-[var(--hairline)]">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-8 transition-colors duration-150"
                        >
                            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                            Back to home
                        </Link>

                        <h1 className="text-4xl font-medium tracking-[-0.025em] text-[var(--text-primary)] mb-3">
                            Now
                        </h1>

                        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] tabular-nums">
                            <span>Updated {nowData.updated}</span>
                            <span>·</span>
                            <span>{nowData.location}</span>
                        </div>
                    </header>

                    <div className="space-y-12">
                        {nowData.sections.map((section, idx) => (
                            <div key={section.id} className="pb-10 border-b border-[var(--hairline)] last:border-b-0">
                                <div className="flex items-baseline gap-3 mb-6">
                                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                                        0{idx + 1}
                                    </span>
                                    <h2 className="text-xl font-medium text-[var(--text-primary)]">
                                        {section.title}
                                    </h2>
                                </div>

                                <ul className="space-y-6 pl-7">
                                    {section.items.map((item, itemIdx) => (
                                        <li key={itemIdx}>
                                            <h3 className="text-base font-medium text-[var(--text-primary)] mb-1">
                                                {item.text}
                                            </h3>
                                            {item.subtext && (
                                                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                                    {item.subtext}
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 pt-8 border-t border-[var(--hairline)] text-xs text-[var(--text-muted)]">
                        Inspired by{' '}
                        <a
                            href="https://nownownow.com/about"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] hover:underline"
                        >
                            Derek Sivers
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Now;
