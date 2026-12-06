import React, { useEffect } from 'react';
import { Home } from 'lucide-react';
import ReactGA from "react-ga4";
import Button from '../components/Button';
import SEO from '../components/SEO';

const NotFound = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        ReactGA.event({
            category: 'Error',
            action: '404',
            label: window.location.pathname
        });
    }, []);

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] flex flex-col justify-center items-center px-6">
            <SEO
                title="404 | Page Not Found"
                description="The page you are looking for does not exist."
                url="/404"
            />

            <div className="max-w-md w-full text-center">
                <h1 className="font-mono text-5xl font-medium tracking-[-0.03em] text-[var(--text-primary)] tabular-nums mb-4">
                    404
                </h1>
                <h2 className="text-xl font-medium text-[var(--text-primary)] mb-3">
                    Lost in Space?
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-8">
                    The page you requested does not exist on this portfolio. Head back to the start to browse case studies and essays.
                </p>
                <Button href="/" variant="primary" size="lg" icon={Home}>
                    Return to Mission Control
                </Button>
            </div>
        </div>
    );
};

export default NotFound;
