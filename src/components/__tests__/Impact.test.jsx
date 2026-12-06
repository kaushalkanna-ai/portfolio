import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Impact from '../Impact';
import { MemoryRouter } from 'react-router-dom';

describe('Impact Component', () => {
    it('renders the Selected work section and tab controls', () => {
        render(
            <MemoryRouter>
                <Impact />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { name: /Selected work/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Engineering/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Strategy/i })).toBeInTheDocument();
    });

    it('switches between Engineering case studies and Strategy essays', () => {
        render(
            <MemoryRouter>
                <Impact />
            </MemoryRouter>
        );

        const engButton = screen.getByRole('button', { name: /Engineering/i });
        const stratButton = screen.getByRole('button', { name: /Strategy/i });

        fireEvent.click(stratButton);
        expect(stratButton.className).toContain('text-[var(--accent)]');
        expect(screen.getByText(/AI Unit Economics/i)).toBeInTheDocument();

        fireEvent.click(engButton);
        expect(engButton.className).toContain('text-[var(--accent)]');
        expect(screen.getByText(/Multi-Agent AI Workflow Orchestration/i)).toBeInTheDocument();
    });
});
