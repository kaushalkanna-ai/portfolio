import React from 'react';

const pillars = [
    {
        title: 'AI & agentic systems',
        tags: ['Agentic AI', 'LLM Orchestration', 'AI Systems & Evals', 'MCP', 'Hybrid RAG', 'MLOps']
    },
    {
        title: 'Cloud & distributed scale',
        tags: ['Cloud Architecture', 'Distributed Systems', 'Microservices', 'Platform Engineering', 'Golang', 'Python', 'AWS', 'Kafka', 'Redis', 'Kubernetes', 'Docker']
    },
    {
        title: 'Leadership & product',
        tags: ['Technical Leadership', 'Product Strategy', 'Global Team Scaling', 'AI FinOps']
    }
];

const About = () => {
    return (
        <section id="about" className="py-16 md:py-24 px-4 sm:px-6 border-t border-[var(--hairline)] bg-[var(--bg)]">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-baseline gap-3 sm:gap-4 mb-8 md:mb-12">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">01</span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                        About me
                    </h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Executive Narrative */}
                    <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                        <p className="text-base sm:text-lg md:text-xl text-[var(--text-primary)] leading-relaxed font-normal">
                            I serve as Senior Vice President of Engineering &amp; Product, splitting my time between system architecture and product direction.
                        </p>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-7">
                            Over the past decade I have built and led engineering groups across the US, Europe, and India, taking products from early architecture sketches to production scale. My background is hands-on backend and distributed systems work. Lately, most of my energy goes into getting AI features past the demo stage: multi-agent workflows, LLM routing and cost controls, automated evaluation suites, and the cloud and developer platforms that keep releases predictable.
                        </p>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-7">
                            Good engineering only counts when customers feel it and the business numbers back it up. I like working closely with product managers, engineers, and executives to cut through complexity, keep technical debt manageable, and ship software teams are proud to run at 3 a.m.
                        </p>

                        <div className="pt-6 border-t border-[var(--hairline)] grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5 sm:gap-6">
                            <div>
                                <div className="font-mono text-xl sm:text-2xl font-medium text-[var(--text-primary)] tabular-nums">12+ yrs</div>
                                <div className="text-xs text-[var(--text-muted)] mt-1">Engineering &amp; product</div>
                            </div>
                            <div>
                                <div className="font-mono text-xl sm:text-2xl font-medium text-[var(--text-primary)] tabular-nums">50M+</div>
                                <div className="text-xs text-[var(--text-muted)] mt-1">Daily posts processed</div>
                            </div>
                            <div>
                                <div className="font-mono text-xl sm:text-2xl font-medium text-[var(--text-primary)] tabular-nums">99.95%</div>
                                <div className="text-xs text-[var(--text-muted)] mt-1">Platform availability</div>
                            </div>
                            <div>
                                <div className="font-mono text-xl sm:text-2xl font-medium text-[var(--text-primary)] tabular-nums whitespace-nowrap">US · EU · IN</div>
                                <div className="text-xs text-[var(--text-muted)] mt-1">Teams led across</div>
                            </div>
                        </div>
                    </div>

                    {/* Capabilities Specification Panel */}
                    <div className="lg:col-span-5 bg-[var(--surface)] border border-[var(--hairline)] rounded-xl divide-y divide-[var(--hairline)]">
                        {pillars.map((pillar) => (
                            <div key={pillar.title} className="p-5 sm:p-6">
                                <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3">
                                    {pillar.title}
                                </h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {pillar.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--raised)] text-[var(--text-secondary)] border border-[var(--hairline)]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
