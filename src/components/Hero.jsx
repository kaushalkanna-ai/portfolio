import React from 'react';
import { motion } from 'framer-motion';
import DownloadResumeButton from './DownloadResumeButton';
import Button from './Button';

const Hero = () => {
    return (
        <section className="relative lg:h-[86vh] lg:min-h-[640px] lg:max-h-[860px] w-full flex items-center bg-[var(--bg)] text-[var(--text-primary)] overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-20">
            {/* Desktop full-bleed optical prism scene blended invisibly into #0b0d14 */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none select-none">
                <img
                    src="/images/hero-prism.webp"
                    alt="Machined optical glass prism splitting cool white light into a cobalt-blue edge on dark slate"
                    width="1376"
                    height="768"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-[72%_center] opacity-90"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(90deg, #0b0d14 0%, rgba(11,13,20,0.92) 34%, rgba(11,13,20,0.32) 62%, rgba(11,13,20,0.2) 100%)'
                    }}
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(180deg, rgba(11,13,20,0.55) 0%, transparent 22%, transparent 72%, #0b0d14 100%)'
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                {/* Mobile & tablet optical prism stage — full uncropped prism above text, zero overlap */}
                <div className="lg:hidden relative w-full max-w-lg mx-auto overflow-hidden">
                    <img
                        src="/images/hero-prism.webp"
                        alt="Machined optical glass prism splitting cool white light into a cobalt-blue edge on dark slate"
                        width="1376"
                        height="768"
                        fetchPriority="high"
                        className="w-full h-auto block"
                    />
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            background:
                                'linear-gradient(180deg, #0b0d14 0%, transparent 18%, transparent 74%, #0b0d14 100%), linear-gradient(90deg, #0b0d14 0%, transparent 12%, transparent 88%, #0b0d14 100%)'
                        }}
                    />
                </div>

                {/* Editorial copy block on pure calm #0b0d14 space */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-7"
                >
                    <p className="font-mono text-xs text-[var(--text-muted)] mb-3 sm:mb-5 leading-relaxed">
                        SVP of Engineering &amp; Product · microDrive · Tampa, FL
                    </p>

                    <h1 className="hero-title text-[36px] sm:text-5xl md:text-[64px] font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-4 sm:mb-6">
                        Kaushal Dontula
                    </h1>

                    <p className="hero-subtitle text-base sm:text-lg md:text-xl text-[var(--text-secondary)] font-normal leading-[1.6] max-w-[36rem] mb-7 sm:mb-9">
                        Senior Engineering &amp; Product Executive designing production AI systems, distributed cloud platforms, and global teams across the US, Europe, and India.
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <Button href="#impact" variant="primary" size="lg" className="w-full sm:w-auto">
                            View my work
                        </Button>
                        <DownloadResumeButton variant="glass" className="w-full sm:w-auto" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
