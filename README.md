# Kaushal Dontula | Engineering & Product

Source code for [dontula.com](https://dontula.com/) — personal executive portfolio combining production AI & cloud architecture case studies with engineering leadership and product strategy essays.

## Stack

- **Core:** React 19 + Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with a dark-only Ink token system (`#0b0d14`) and IBM Plex Sans / Mono typography
- **Routing & SEO:** React Router v7, `react-helmet-async`, GitHub Pages SPA fallback (`public/404.html`), `sitemap.xml`, `llms.txt` & `llms-full.txt`
- **Motion & Scrolling:** Framer Motion (`LazyMotion`) + Lenis (respects `prefers-reduced-motion`)
- **Testing:** Vitest + React Testing Library
- **Hosting:** GitHub Pages (`gh-pages`)

## Local Development

```bash
# Install dependencies (react-helmet-async declares peer dep React <=18)
npm ci --legacy-peer-deps

# Start local dev server
npm run dev

# Run unit tests
npm run test

# Run tests with coverage report
npm run test:coverage

# Build for production
npm run build

# Optional: inspect bundle composition (writes ./stats.html)
ANALYZE=true npm run build

# Build and publish to GitHub Pages
npm run deploy
```

## Project Structure

```text
public/
├── 404.html                     # GitHub Pages SPA deep-link redirect
├── CNAME                        # Custom domain (dontula.com)
├── Kaushal_Dontula_Resume.pdf   # Two-page executive resume
├── images/                      # WebP hero prism, OG card, and architecture diagrams
├── llms.txt & llms-full.txt     # Plain-text profile index for LLM crawlers
├── robots.txt & sitemap.xml     # Search indexing metadata
src/
├── components/                  # Sections & UI primitives (Hero, Navbar, About, Experience, Impact, Education, Contact, Footer)
│   └── __tests__/               # Component unit tests
├── data/                        # Content modules (experience.js, projects.js, writing.js, now.js)
├── pages/                       # Route views (CaseStudy, BlogPost, Now, NotFound)
│   └── __tests__/               # Page unit tests
├── test/                        # Vitest + JSDOM test setup
└── utils/                       # Motion/performance preference detection
```

## Design Attribution

Visual redesign guided by [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`), licensed under CC BY 4.0.

© 2026 Kaushal Dontula. All rights reserved.
