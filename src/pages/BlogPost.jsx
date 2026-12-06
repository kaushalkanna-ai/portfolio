import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import { articles } from '../data/writing';

const slugifyHeading = (text) =>
    text
        .toLowerCase()
        .replace(/<[^>]+>/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

const BlogPost = () => {
    const { slug } = useParams();
    const [activeHeading, setActiveHeading] = useState('');

    const articleIndex = useMemo(
        () => articles.findIndex(a => a.slug === slug),
        [slug]
    );
    const article = articleIndex >= 0 ? articles[articleIndex] : null;
    const prevArticle = articleIndex > 0 ? articles[articleIndex - 1] : null;
    const nextArticle = articleIndex >= 0 && articleIndex < articles.length - 1 ? articles[articleIndex + 1] : null;

    const { processedContent, headings } = useMemo(() => {
        if (!article) return { processedContent: '', headings: [] };
        const extracted = [];
        const updated = article.content.replace(/<h2>(.*?)<\/h2>/gi, (_, inner) => {
            const cleanText = inner.replace(/<[^>]+>/g, '').trim();
            const id = slugifyHeading(cleanText);
            extracted.push({ id, text: cleanText });
            return `<h2 id="${id}">${inner}</h2>`;
        });
        return { processedContent: updated, headings: extracted };
    }, [article]);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (headings.length > 0) setActiveHeading(headings[0].id);
    }, [slug, headings]);

    useEffect(() => {
        if (headings.length === 0) return;

        const handleScroll = () => {
            const offset = 150;
            let current = headings[0].id;
            for (const h of headings) {
                const el = document.getElementById(h.id);
                if (el && el.getBoundingClientRect().top <= offset) {
                    current = h.id;
                }
            }
            setActiveHeading(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [headings]);

    if (!article) {
        return <Navigate to="/404" replace />;
    }

    return (
        <article className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pt-20 sm:pt-24 pb-16 sm:pb-24">
            <SEO
                title={article.title}
                description={article.summary}
                url={`/writing/${article.slug}`}
                type="article"
            />

            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    {/* Main Article Column */}
                    <div className="lg:col-span-8 max-w-3xl w-full">
                        <Link
                            to="/#impact"
                            state={{ activeTab: 'writing' }}
                            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-8 transition-colors duration-150"
                        >
                            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                            Back to writing
                        </Link>

                        <header className="mb-10 border-b border-[var(--hairline)] pb-10">
                            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)] tabular-nums mb-4">
                                <span>{article.date}</span>
                                <span>·</span>
                                <span>{article.readTime}</span>
                                <span>·</span>
                                <span>{article.tags.join(' · ')}</span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.12] text-[var(--text-primary)] mb-5">
                                {article.title}
                            </h1>

                            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                                {article.summary}
                            </p>
                        </header>

                        {article.keyTakeaways && (
                            <div className="bg-[var(--surface)] rounded-xl p-5 sm:p-6 mb-8 sm:mb-10 border border-[var(--hairline)]">
                                <h2 className="font-mono text-xs text-[var(--text-muted)] mb-4">
                                    Key takeaways
                                </h2>
                                <ul className="space-y-2.5 pl-4 list-disc text-sm text-[var(--text-secondary)] leading-relaxed marker:text-[var(--text-muted)]">
                                    {article.keyTakeaways.map((point, idx) => (
                                        <li key={idx}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {headings.length > 0 && (
                            <details className="lg:hidden mb-8 rounded-xl bg-[var(--surface)] border border-[var(--hairline)] px-5 py-3.5">
                                <summary className="font-mono text-xs text-[var(--text-secondary)] cursor-pointer select-none">
                                    On this page ({headings.length})
                                </summary>
                                <ul className="mt-3 pt-3 border-t border-[var(--hairline)] space-y-2">
                                    {headings.map((h) => (
                                        <li key={h.id}>
                                            <a
                                                href={`#${h.id}`}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    const el = document.getElementById(h.id);
                                                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                                                }}
                                                className="block py-1 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                                            >
                                                {h.text}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        )}

                        <div
                            className="space-y-5 text-base leading-8 text-[var(--text-secondary)]
                                [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-[-0.015em] [&_h2]:text-[var(--text-primary)] [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:scroll-mt-24
                                [&_p.lead]:text-lg [&_p.lead]:text-[var(--text-primary)] [&_p.lead]:leading-8
                                [&_strong]:font-medium [&_strong]:text-[var(--text-primary)]
                                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:my-5
                                [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ol]:my-5
                                [&_blockquote]:border-l-2 [&_blockquote]:border-[var(--accent)] [&_blockquote]:pl-5 [&_blockquote]:my-6 [&_blockquote]:text-[var(--text-primary)]
                                [&_code]:font-mono [&_code]:text-xs [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-[var(--raised)] [&_code]:text-[var(--text-primary)]"
                            dangerouslySetInnerHTML={{ __html: processedContent }}
                        />

                        {(prevArticle || nextArticle) && (
                            <div className="mt-14 pt-10 border-t border-[var(--hairline)] grid sm:grid-cols-2 gap-4">
                                {prevArticle ? (
                                    <Link
                                        to={`/writing/${prevArticle.slug}`}
                                        className="group p-5 rounded-xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] bg-[var(--surface)] transition-colors duration-150"
                                    >
                                        <span className="font-mono text-xs text-[var(--text-muted)] flex items-center gap-1.5 mb-2">
                                            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            Newer
                                        </span>
                                        <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150 line-clamp-2">
                                            {prevArticle.title}
                                        </span>
                                    </Link>
                                ) : <div />}

                                {nextArticle && (
                                    <Link
                                        to={`/writing/${nextArticle.slug}`}
                                        className="group p-5 rounded-xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] bg-[var(--surface)] transition-colors duration-150 text-left sm:text-right"
                                    >
                                        <span className="font-mono text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5 mb-2">
                                            Older
                                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        </span>
                                        <span className="block text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150 line-clamp-2">
                                            {nextArticle.title}
                                        </span>
                                    </Link>
                                )}
                            </div>
                        )}

                        <div className="mt-10 pt-10 border-t border-[var(--hairline)]">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--surface)] p-6 rounded-xl border border-[var(--hairline)]">
                                <div>
                                    <h3 className="text-base font-medium text-[var(--text-primary)]">
                                        Continue the conversation
                                    </h3>
                                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                                        Happy to compare notes on engineering leadership and product strategy.
                                    </p>
                                </div>
                                <a
                                    href="https://www.linkedin.com/in/kaushaldontula/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[var(--raised)] hover:border-[var(--text-muted)] border border-[var(--hairline-strong)] text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 shrink-0"
                                >
                                    Connect on LinkedIn
                                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" strokeWidth={1.5} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Sticky Desktop Table of Contents */}
                    {headings.length > 0 && (
                        <aside className="hidden lg:block lg:col-span-4 sticky top-24">
                            <div className="p-6 rounded-xl bg-[var(--surface)] border border-[var(--hairline)]">
                                <div className="font-mono text-xs text-[var(--text-muted)] mb-4">
                                    On this page
                                </div>
                                <nav aria-label="Table of contents">
                                    <ul className="space-y-2.5 border-l border-[var(--hairline)]">
                                        {headings.map((h) => {
                                            const active = activeHeading === h.id;
                                            return (
                                                <li key={h.id}>
                                                    <a
                                                        href={`#${h.id}`}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            const el = document.getElementById(h.id);
                                                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                                                        }}
                                                        className={`block pl-4 -ml-px border-l-2 text-sm transition-colors duration-150 ${
                                                            active
                                                                ? 'border-[var(--accent)] text-[var(--text-primary)] font-medium'
                                                                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                                        }`}
                                                    >
                                                        {h.text}
                                                    </a>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </nav>
                            </div>
                        </aside>
                    )}
                </div>
            </div>
        </article>
    );
};

export default BlogPost;
