import React from 'react';

const Education = () => {
    return (
        <section id="education" className="py-16 md:py-24 px-4 sm:px-6 border-t border-[var(--hairline)] bg-[var(--bg)]">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-baseline gap-3 sm:gap-4 mb-8 md:mb-12">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">04</span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                        Education
                    </h2>
                </div>

                <div className="grid md:grid-cols-12 gap-5 sm:gap-6">
                    {/* Academic Degrees */}
                    <div className="md:col-span-7 bg-[var(--surface)] border border-[var(--hairline)] rounded-xl divide-y divide-[var(--hairline)]">
                        <div className="p-5 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                                <h3 className="text-base font-medium text-[var(--text-primary)]">
                                    Master of Science, Computer Science
                                </h3>
                                <span className="font-mono text-xs text-[var(--text-muted)]">MS</span>
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] mt-1">
                                Illinois Institute of Technology, Chicago
                            </p>
                        </div>

                        <div className="p-5 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                                <h3 className="text-base font-medium text-[var(--text-primary)]">
                                    Bachelor of Technology, Information Technology
                                </h3>
                                <span className="font-mono text-xs text-[var(--text-muted)]">BTech</span>
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] mt-1">
                                Jawaharlal Nehru Technological University
                            </p>
                        </div>

                        <div className="p-5 sm:p-6">
                            <div className="text-xs font-mono text-[var(--text-muted)] mb-2">
                                Specialized coursework
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                Advanced Data Structures, Distributed Systems, Cloud Computing, Enterprise Web Development, Machine Learning, Operating System Design, Software Architecture, Software Project Management.
                            </p>
                        </div>
                    </div>

                    {/* Volunteering */}
                    <div className="md:col-span-5 bg-[var(--surface)] border border-[var(--hairline)] rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-mono text-[var(--text-muted)] mb-4">
                                Community &amp; volunteering
                            </div>
                            <h3 className="text-base font-medium text-[var(--text-primary)]">
                                YouthBuild USA
                            </h3>
                            <p className="text-sm text-[var(--accent)] mt-0.5">
                                Education &amp; mentorship support
                            </p>
                            <p className="text-sm text-[var(--text-secondary)] mt-4 leading-relaxed">
                                Supporting education and career-readiness programs that help young adults build practical skills, finish their schooling, and strengthen their local communities.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
