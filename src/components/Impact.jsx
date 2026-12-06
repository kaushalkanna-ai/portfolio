import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { articles } from '../data/writing';

const Impact = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'projects');

    const featuredProjects = projects.slice(0, 3);
    const moreProjects = projects.slice(3);

    const featuredArticles = articles.slice(0, 3);
    const moreArticles = articles.slice(3);

    return (
        <section id="impact" className="py-16 md:py-24 px-4 sm:px-6 border-t border-[var(--hairline)] bg-[var(--bg)]">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-12">
                    <div>
                        <div className="flex items-baseline gap-3 sm:gap-4">
                            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">03</span>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                                Selected work
                            </h2>
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] mt-2 md:pl-8">
                            Architecture case studies and notes on AI systems, distributed platforms, and leadership.
                        </p>
                    </div>

                    {/* Segmented Tab Control: full-width touch targets on mobile, compact on sm+ */}
                    <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex p-1 rounded-[10px] bg-[var(--surface)] border border-[var(--hairline-strong)]">
                        <button
                            type="button"
                            onClick={() => setActiveTab('projects')}
                            className={`h-10 sm:h-8 px-3.5 rounded-[6px] text-sm font-medium transition-[color,background-color] duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                                activeTab === 'projects'
                                    ? 'bg-[var(--raised)] text-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                        >
                            <span>Engineering</span>
                            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                                {projects.length}
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('writing')}
                            className={`h-10 sm:h-8 px-3.5 rounded-[6px] text-sm font-medium transition-[color,background-color] duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                                activeTab === 'writing'
                                    ? 'bg-[var(--raised)] text-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                        >
                            <span>Strategy</span>
                            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                                {articles.length}
                            </span>
                        </button>
                    </div>
                </div>

                {activeTab === 'projects' ? (
                    <div className="space-y-10 md:space-y-12">
                        {/* Featured Top 3 Flagship AI Systems */}
                        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
                            {featuredProjects.map((project, idx) => (
                                <Link
                                    to={`/projects/${project.slug}`}
                                    key={project.slug}
                                    className="group flex flex-col bg-[var(--surface)] border border-[var(--hairline)] hover:border-[var(--hairline-strong)] rounded-xl overflow-hidden transition-colors duration-150"
                                >
                                    <div className="p-4 bg-[#10131c] border-b border-[var(--hairline)] aspect-[16/10] flex items-center justify-center overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={`${project.title} architecture diagram`}
                                            className="w-full h-full object-contain invert hue-rotate-180 contrast-[1.08] brightness-[0.92] mix-blend-lighten"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-5 flex flex-col flex-grow">
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                                                0{idx + 1}
                                            </span>
                                            <ArrowUpRight
                                                className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-150"
                                                strokeWidth={1.5}
                                            />
                                        </div>
                                        <h3 className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150 leading-snug mb-2">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-grow">
                                            {project.description}
                                        </p>
                                        <div className="pt-3 border-t border-[var(--hairline)] font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                                            {project.impact}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Compact Systems Archive */}
                        <div>
                            <div className="text-xs font-mono text-[var(--text-muted)] mb-3 sm:mb-4">
                                Additional systems
                            </div>
                            <div className="border-t border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                                {moreProjects.map((project, idx) => (
                                    <Link
                                        to={`/projects/${project.slug}`}
                                        key={project.slug}
                                        className="group py-4 sm:px-3 sm:-mx-3 rounded-lg hover:bg-[var(--surface)] grid md:grid-cols-12 gap-2 md:gap-6 items-baseline transition-colors duration-150"
                                    >
                                        <div className="md:col-span-5 flex items-baseline justify-between gap-3">
                                            <div className="flex items-baseline gap-3 min-w-0">
                                                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                                                    0{idx + 4}
                                                </span>
                                                <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
                                                    {project.title}
                                                </span>
                                            </div>
                                            <ArrowUpRight
                                                className="md:hidden w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                                                strokeWidth={1.5}
                                            />
                                        </div>
                                        <div className="md:col-span-4 pl-7 md:pl-0 font-mono text-xs text-[var(--text-secondary)]">
                                            {project.impact}
                                        </div>
                                        <div className="md:col-span-3 pl-7 md:pl-0 flex items-center justify-between md:justify-end gap-2">
                                            <span className="text-xs text-[var(--text-muted)] truncate">
                                                {project.tech.slice(0, 3).join(' · ')}
                                            </span>
                                            <ArrowUpRight
                                                className="hidden md:block w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-150"
                                                strokeWidth={1.5}
                                            />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-10 md:space-y-12">
                        {/* Featured Top 3 Recent Essays */}
                        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
                            {featuredArticles.map((article) => (
                                <Link
                                    to={`/writing/${article.slug}`}
                                    key={article.id}
                                    className="group flex flex-col bg-[var(--surface)] border border-[var(--hairline)] hover:border-[var(--hairline-strong)] rounded-xl p-5 sm:p-6 transition-colors duration-150"
                                >
                                    <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                                        <span>{article.date}</span>
                                        <span>{article.readTime}</span>
                                    </div>
                                    <h3 className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150 leading-snug mb-2.5 sm:mb-3">
                                        {article.title}
                                    </h3>
                                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5 sm:mb-6 flex-grow">
                                        {article.summary}
                                    </p>
                                    <div className="pt-3 border-t border-[var(--hairline)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                                        <span className="font-mono">{article.tags.join(' · ')}</span>
                                        <ArrowUpRight
                                            className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-150 shrink-0"
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Editorial Essay Index */}
                        <div>
                            <div className="text-xs font-mono text-[var(--text-muted)] mb-3 sm:mb-4">
                                Archive
                            </div>
                            <div className="border-t border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                                {moreArticles.map((article) => (
                                    <Link
                                        to={`/writing/${article.slug}`}
                                        key={article.id}
                                        className="group py-4 sm:px-3 sm:-mx-3 rounded-lg hover:bg-[var(--surface)] grid md:grid-cols-12 gap-1.5 md:gap-6 items-baseline transition-colors duration-150"
                                    >
                                        <div className="md:col-span-2 flex items-center justify-between">
                                            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                                                {article.date}
                                            </span>
                                            <ArrowUpRight
                                                className="md:hidden w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                                                strokeWidth={1.5}
                                            />
                                        </div>
                                        <span className="md:col-span-5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
                                            {article.title}
                                        </span>
                                        <span className="md:col-span-4 text-xs text-[var(--text-secondary)] line-clamp-2 md:line-clamp-1">
                                            {article.summary}
                                        </span>
                                        <span className="hidden md:flex md:col-span-1 items-center justify-end font-mono text-xs text-[var(--text-muted)]">
                                            <ArrowUpRight
                                                className="w-4 h-4 group-hover:text-[var(--accent)] transition-colors duration-150"
                                                strokeWidth={1.5}
                                            />
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Impact;
