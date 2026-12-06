import React, { useState } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Button from './Button';
import { trackFormSubmission } from './Analytics';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [submittedName, setSubmittedName] = useState('');

    const ACCESS_KEY = "5615857f-6dc4-4b6a-9bd9-1853feb303c1";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        const object = {
            access_key: ACCESS_KEY,
            ...formData
        };
        const json = JSON.stringify(object);

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: json
            }).then((res) => res.json());

            if (res.success) {
                setSubmittedName(formData.name);
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                trackFormSubmission('Contact Form', true);
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setErrorMessage(res.message || "Something went wrong. Please try again.");
                trackFormSubmission('Contact Form', false);
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
            setErrorMessage("Failed to send message. Please check your connection.");
            trackFormSubmission('Contact Form', false);
        }
    };

    const inputClass =
        "w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg)] text-[var(--text-primary)] border border-[var(--hairline-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] outline-none transition-colors duration-150 text-base sm:text-sm placeholder:text-[var(--text-muted)]";

    return (
        <div className="w-full bg-[var(--surface)] rounded-xl p-5 sm:p-6 md:p-8 border border-[var(--hairline)]">
            {status === 'success' ? (
                <div className="text-center py-12">
                    <div className="w-10 h-10 rounded-lg bg-[var(--raised)] border border-[var(--hairline)] flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-5 h-5 text-[var(--positive)]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">Message Sent!</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                        Thanks for reaching out{submittedName ? `, ${submittedName}` : ''}. I'll get back to you soon.
                    </p>
                    <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-6 text-sm text-[var(--accent)] hover:underline cursor-pointer"
                    >
                        Send another message
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5 text-left">
                            <label htmlFor="name" className="block text-xs font-medium text-[var(--text-secondary)]">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className={inputClass}
                                placeholder="Your name"
                            />
                        </div>
                        <div className="space-y-1.5 text-left">
                            <label htmlFor="email" className="block text-xs font-medium text-[var(--text-secondary)]">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className={inputClass}
                                placeholder="name@company.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                        <label htmlFor="message" className="block text-xs font-medium text-[var(--text-secondary)]">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            className={`${inputClass} resize-none`}
                            placeholder="Share a quick note about the role or topic"
                        />
                    </div>

                    {status === 'error' && (
                        <div className="p-3.5 bg-[var(--raised)] border border-[var(--negative)]/40 rounded-lg flex items-start gap-2.5 text-sm text-[var(--negative)] text-left">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                            <p>{errorMessage}</p>
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full justify-center"
                        disabled={status === 'submitting'}
                    >
                        {status === 'submitting' ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin mr-2" strokeWidth={1.5} />
                                Sending...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4 mr-2" strokeWidth={1.5} />
                                Send Message
                            </>
                        )}
                    </Button>
                </form>
            )}
        </div>
    );
};

export default ContactForm;
