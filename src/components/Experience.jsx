import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { experiences } from '../data/experience';

const Experience = () => {
    const [openIndices, setOpenIndices] = useState(() => new Set([0]));
    const allOpen = openIndices.size === experiences.length;

    const toggleIndex = (idx) => {
        setOpenIndices((prev) => {
            const next = new Set(prev);
            if (next.has(idx)) {
                next.delete(idx);
            } else {
                next.add(idx);
            }
            return next;
        });
    };

    const toggleAll = () => {
        if (allOpen) {
            setOpenIndices(new Set());
        } else {
            setOpenIndices(new Set(experiences.map((_, i) => i)));
        }
    };

    return (
        <section id="experience" className="py-16 md:py-24 px-4 sm:px-6 border-t border-[var(--hairline)] bg-[var(--bg)]">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-baseline justify-between gap-4 mb-8 md:mb-12">
                    <div className="flex items-baseline gap-3 sm:gap-4">
                        <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">02</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                            Experience
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={toggleAll}
                        className="h-9 px-3.5 rounded-lg text-xs font-medium bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--hairline-strong)] hover:bg-[var(--raised)] transition-colors duration-150 cursor-pointer shrink-0"
                    >
                        {allOpen ? 'Collapse all' : 'Expand all'}
                    </button>
                </div>

                <div className="border-t border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                    {experiences.map((exp, index) => {
                        const isOpen = openIndices.has(index);
                        const isCurrent = index === 0;

                        return (
                            <div
                                key={`${exp.company}-${exp.period}`}
                                className="py-5 sm:py-6 grid md:grid-cols-12 gap-2.5 md:gap-8"
                            >
                                {/* Left Meta Column */}
                                <div className="md:col-span-4 flex flex-wrap md:flex-col items-center md:items-start justify-between md:justify-start gap-x-3 gap-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                                            {exp.period}
                                        </span>
                                        {isCurrent && (
                                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)]">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                                                Current
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-xs text-[var(--text-muted)]">
                                        {exp.location}
                                    </span>
                                </div>

                                {/* Right Role & Details Column */}
                                <div className="md:col-span-8">
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                                        <div>
                                            <h3 className="text-base sm:text-lg font-medium text-[var(--text-primary)] leading-snug">
                                                {exp.role}
                                            </h3>
                                            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                                                {exp.company}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => toggleIndex(index)}
                                            aria-expanded={isOpen}
                                            className="self-start shrink-0 inline-flex items-center gap-1.5 h-9 sm:h-8 px-2.5 -ml-2.5 sm:ml-0 rounded-md text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--raised)] transition-colors duration-150 cursor-pointer"
                                        >
                                            <span>{isOpen ? 'Close details' : 'View details'}</span>
                                            <ChevronDown
                                                className="w-4 h-4 transition-transform duration-150"
                                                strokeWidth={1.5}
                                                style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                            />
                                        </button>
                                    </div>

                                    {isOpen && (
                                        <ul className="mt-3 sm:mt-4 space-y-2.5 pl-4 list-disc text-sm text-[var(--text-secondary)] leading-relaxed marker:text-[var(--text-muted)]">
                                            {exp.points.map((point, i) => (
                                                <li
                                                    key={i}
                                                    dangerouslySetInnerHTML={{
                                                        __html: point.replace(
                                                            /\*\*(.*?)\*\*/g,
                                                            '<strong class="text-[var(--text-primary)] font-medium">$1</strong>'
                                                        )
                                                    }}
                                                />
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Experience;
