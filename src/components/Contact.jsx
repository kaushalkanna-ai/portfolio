import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import ContactForm from './ContactForm';

const EMAIL = 'kaushal.dontula@gmail.com';

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(EMAIL);
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 border-t border-[var(--hairline)] bg-[var(--bg)]">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-baseline gap-3 sm:gap-4 mb-8 md:mb-12">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">05</span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                        Let's work together
                    </h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Direct Info & Quick Actions */}
                    <div className="lg:col-span-5 space-y-8">
                        <p className="text-base text-[var(--text-secondary)] leading-7">
                            Want to talk engineering leadership, AI architecture, or a product role? Send a message or reach out directly. I read everything myself and usually reply within a couple of days.
                        </p>

                        <div className="space-y-3 pt-2 border-t border-[var(--hairline)]">
                            <div className="text-xs font-mono text-[var(--text-muted)] pt-3">
                                Direct channels
                            </div>

                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label="Copy email address"
                                className="w-full h-11 px-4 rounded-lg bg-[var(--surface)] hover:bg-[var(--raised)] border border-[var(--hairline-strong)] flex items-center justify-between gap-3 text-sm text-[var(--text-primary)] transition-colors duration-150 cursor-pointer"
                            >
                                <span className="inline-flex items-center gap-2.5 min-w-0">
                                    <Mail className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} />
                                    <span className="font-mono text-xs truncate">{EMAIL}</span>
                                </span>
                                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] shrink-0">
                                    {copied ? (
                                        <>
                                            <Check className="w-4 h-4 text-[var(--positive)]" strokeWidth={1.5} />
                                            <span className="text-[var(--positive)]">Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-4 h-4" strokeWidth={1.5} />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </span>
                            </button>

                            <a
                                href="https://www.linkedin.com/in/kaushaldontula/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full h-11 px-4 rounded-lg bg-[var(--surface)] hover:bg-[var(--raised)] border border-[var(--hairline-strong)] flex items-center justify-between gap-3 text-sm text-[var(--text-primary)] transition-colors duration-150"
                            >
                                <span>Message on LinkedIn</span>
                                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-7">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
