import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Hero from '../Hero';
import { MemoryRouter } from 'react-router-dom';

vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, whileTap: _wt, ...props }) => <div {...props}>{children}</div>,
        button: ({ children, whileTap: _wt, ...props }) => <button {...props}>{children}</button>,
        a: ({ children, whileTap: _wt, ...props }) => <a {...props}>{children}</a>,
        create: (Component) => ({ whileTap: _wt, ...props }) => <Component {...props} />,
    },
    AnimatePresence: ({ children }) => <>{children}</>
}));

describe('Hero Component', () => {
    it('renders the main headline and positioning subheadline', () => {
        render(
                <MemoryRouter>
                    <Hero />
                </MemoryRouter>
        );

        expect(screen.getByText(/Kaushal Dontula/i)).toBeInTheDocument();
        expect(screen.getByText(/Senior Engineering & Product Executive/i)).toBeInTheDocument();
    });

    it('renders primary and secondary call-to-action buttons', () => {
        render(
                <MemoryRouter>
                    <Hero />
                </MemoryRouter>
        );
        expect(screen.getByText(/View My Work/i)).toBeInTheDocument();
        expect(screen.getByText(/View Resume/i)).toBeInTheDocument();
    });

    it('renders the optical prism hero visual', () => {
        render(
                <MemoryRouter>
                    <Hero />
                </MemoryRouter>
        );
        const images = screen.getAllByAltText(/optical glass prism/i);
        expect(images.length).toBeGreaterThan(0);
    });
});
