import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '../data/projects';
import { ArrowLeft, ArrowRight, ZoomIn, X } from 'lucide-react';
import Button from '../components/Button';
import SEO from '../components/SEO';
import { trackProjectView } from '../components/Analytics';

const CaseStudy = () => {
    const { slug } = useParams();
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const projectIndex = projects.findIndex(p => p.slug === slug);
    const project = projects[projectIndex];

    const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

    useEffect(() => {
        window.scrollTo(0, 0);
        setIsLightboxOpen(false);
        if (project) {
            trackProjectView(slug);
        }
    }, [slug, project]);

    useEffect(() => {
        if (!isLightboxOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsLightboxOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isLightboxOpen]);

    if (!project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--text-primary)] px-6">
                <h1 className="text-3xl font-medium mb-4">Project not found</h1>
                <Button href="/" variant="primary">Return home</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pt-20 sm:pt-24 pb-16 sm:pb-24">
            <SEO
                title={project.title}
                description={project.description}
                image={project.image}
                url={`/projects/${project.slug}`}
            />

            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <header className="pb-10 sm:pb-12 border-b border-[var(--hairline)]">
                    <div className="mb-8">
                        <Link
                            to="/#impact"
                            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                        >
                            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                            Back to portfolio
                        </Link>
                    </div>

                    <div className="font-mono text-xs text-[var(--text-muted)] tabular-nums mb-3">
                        Case study 0{projectIndex + 1}
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.1] text-[var(--text-primary)] mb-5 max-w-4xl">
                        {project.title}
                    </h1>

                    <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl mb-8">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {project.tech.map(t => (
                            <span
                                key={t}
                                className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--hairline)]"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </header>

                {/* Metrics Ledger */}
                <div className="grid md:grid-cols-3 border-b border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
                    <div className="py-6 md:pr-6">
                        <h2 className="font-mono text-xs text-[var(--text-muted)] mb-2">Goal</h2>
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                            {project.goal || "Transform unstructured data into actionable intelligence."}
                        </p>
                    </div>
                    <div className="py-6 md:px-6">
                        <h2 className="font-mono text-xs text-[var(--text-muted)] mb-2">Impact</h2>
                        <p className="text-sm font-mono text-[var(--accent)] leading-relaxed">
                            {project.impact}
                        </p>
                    </div>
                    <div className="py-6 md:pl-6">
                        <h2 className="font-mono text-xs text-[var(--text-muted)] mb-2">Timeline</h2>
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                            {project.timeline || "3 Months Architecture to Production"}
                        </p>
                    </div>
                </div>

                {/* Challenge & Solution */}
                <div className="py-16 grid md:grid-cols-2 gap-12 border-b border-[var(--hairline)]">
                    <section>
                        <h2 className="text-xl font-medium text-[var(--text-primary)] mb-4">
                            The challenge
                        </h2>
                        <p className="text-base text-[var(--text-secondary)] leading-7">
                            {project.challenge || "No challenge description available."}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-medium text-[var(--text-primary)] mb-4">
                            The solution
                        </h2>
                        <p className="text-base text-[var(--text-secondary)] leading-7">
                            {project.solution || "No solution description available."}
                        </p>
                    </section>
                </div>

                {/* System Architecture */}
                <section className="py-16 border-b border-[var(--hairline)]">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline mb-6 gap-2">
                        <h2 className="text-xl font-medium text-[var(--text-primary)]">
                            System architecture
                        </h2>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                            Click diagram to expand
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-6 items-start">
                        <button
                            type="button"
                            onClick={() => setIsLightboxOpen(true)}
                            className="lg:col-span-8 group relative rounded-xl overflow-hidden border border-[var(--hairline-strong)] bg-[#10131c] text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            aria-label={`Expand ${project.title} architecture diagram`}
                        >
                            <div className="p-3 sm:p-6 md:p-8 flex items-center justify-center bg-[#10131c] min-h-[220px] sm:min-h-[360px]">
                                <img
                                    src={project.image}
                                    alt={`${project.title} architecture diagram`}
                                    className="w-full h-auto object-contain invert hue-rotate-180 contrast-[1.08] brightness-[0.92] mix-blend-lighten"
                                />
                            </div>
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--text-primary)] text-xs font-mono">
                                <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.5} />
                                Zoom
                            </span>
                        </button>

                        <div className="lg:col-span-4 bg-[var(--surface)] border border-[var(--hairline)] rounded-xl divide-y divide-[var(--hairline)]">
                            <div className="px-5 py-3.5 font-mono text-xs text-[var(--text-muted)]">
                                Core components
                            </div>
                            {project.architectureHighlights ? (
                                project.architectureHighlights.map((highlight, idx) => (
                                    <div key={idx} className="p-5">
                                        <h3 className="text-sm font-medium text-[var(--text-primary)] mb-1.5">
                                            {highlight.component}
                                        </h3>
                                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                            {highlight.description}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="p-5 text-sm text-[var(--text-muted)]">No architecture details available.</p>
                            )}
                        </div>
                    </div>
                </section>

                {/* Results */}
                {project.results && (
                    <section className="py-16 border-b border-[var(--hairline)]">
                        <h2 className="text-xl font-medium text-[var(--text-primary)] mb-8">
                            Key outcomes
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {project.results.map((result, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[var(--surface)] border border-[var(--hairline)] rounded-xl p-6"
                                >
                                    <span className="block font-mono text-xs text-[var(--text-muted)] tabular-nums mb-3">
                                        0{idx + 1}
                                    </span>
                                    <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                                        {result}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Navigation Footer */}
                <div className="pt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <Link
                        to="/#impact"
                        className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                    >
                        Back to selected work
                    </Link>

                    <Link
                        to={`/projects/${nextProject.slug}`}
                        className="group flex items-center gap-4 text-left sm:text-right"
                    >
                        <div>
                            <span className="block font-mono text-xs text-[var(--text-muted)] mb-1">
                                Next case study
                            </span>
                            <span className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
                                {nextProject.title}
                            </span>
                        </div>
                        <span className="w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--hairline-strong)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:bg-[var(--raised)] transition-colors duration-150 shrink-0">
                            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                    </Link>
                </div>
            </div>

            {/* Architecture Diagram Lightbox */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => setIsLightboxOpen(false)}
                        className="fixed inset-0 z-[90] bg-[#0b0d14]/94 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${project.title} diagram preview`}
                    >
                        <button
                            type="button"
                            onClick={() => setIsLightboxOpen(false)}
                            className="absolute top-6 right-6 w-10 h-10 rounded-lg bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                            aria-label="Close diagram zoom"
                        >
                            <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#10131c] border border-[var(--hairline-strong)] rounded-2xl p-4 sm:p-6 max-w-4xl w-full max-h-[88vh] flex items-center justify-center cursor-default overflow-auto"
                        >
                            <img
                                src={project.image}
                                alt={`${project.title} architecture diagram enlarged`}
                                className="max-h-[80vh] w-auto object-contain invert hue-rotate-180 contrast-[1.08] brightness-[0.92] mix-blend-lighten"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CaseStudy;
