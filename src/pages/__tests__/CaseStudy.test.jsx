import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CaseStudy from '../CaseStudy';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { projects } from '../../data/projects';

// Mock SEO component to avoid Helmet issues
vi.mock('../../components/SEO', () => ({
    default: () => null
}));

describe('CaseStudy Page', () => {
    it('renders project details for a valid slug', () => {
        const project = projects[0];

        render(
                <MemoryRouter initialEntries={[`/projects/${project.slug}`]}>
                    <Routes>
                        <Route path="/projects/:slug" element={<CaseStudy />} />
                    </Routes>
                </MemoryRouter>
        );

        expect(screen.getByRole('heading', { level: 1, name: project.title })).toBeInTheDocument();

        expect(screen.getByText(project.description)).toBeInTheDocument();

        expect(screen.getByText(/Back to Portfolio/i)).toBeInTheDocument();
    });

    it('renders "Project Not Found" for invalid slug', () => {
        render(
                <MemoryRouter initialEntries={['/projects/invalid-slug']}>
                    <Routes>
                        <Route path="/projects/:slug" element={<CaseStudy />} />
                    </Routes>
                </MemoryRouter>
        );

        expect(screen.getByText(/Project Not Found/i)).toBeInTheDocument();
        expect(screen.getByText(/Return Home/i)).toBeInTheDocument();
    });
});
