import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Hero from '../Hero';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';

vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }) => <div {...props}>{children}</div>,
        button: ({ children, ...props }) => <button {...props}>{children}</button>,
        a: ({ children, ...props }) => <a {...props}>{children}</a>,
    },
    AnimatePresence: ({ children }) => <>{children}</>
}));

describe('Hero Component', () => {
    it('renders the main headline and positioning subheadline', () => {
        render(
            <ThemeProvider>
                <MemoryRouter>
                    <Hero />
                </MemoryRouter>
            </ThemeProvider>
        );

        expect(screen.getByText(/Kaushal Dontula/i)).toBeInTheDocument();
        expect(screen.getByText(/Senior Engineering & Product Executive/i)).toBeInTheDocument();
    });

    it('renders primary and secondary call-to-action buttons', () => {
        render(
            <ThemeProvider>
                <MemoryRouter>
                    <Hero />
                </MemoryRouter>
            </ThemeProvider>
        );
        expect(screen.getByText(/View My Work/i)).toBeInTheDocument();
        expect(screen.getByText(/View Resume/i)).toBeInTheDocument();
    });

    it('renders the optical prism hero visual', () => {
        render(
            <ThemeProvider>
                <MemoryRouter>
                    <Hero />
                </MemoryRouter>
            </ThemeProvider>
        );
        const images = screen.getAllByAltText(/optical glass prism/i);
        expect(images.length).toBeGreaterThan(0);
    });
});
