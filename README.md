# Devansh Gupta — Volume 01 Portfolio

Editorial manga-styled portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, and custom **GLSL WebGL** shaders.

## Chapters & Routes

- **`/`** — Interactive 8-chapter Volume 01 chronicle (`src/components/sections/`):
  - `01 OPENING` — Hero character plate (`LivingArtCanvas`), slashed title typography, CTA & live metadata
  - `02 WORK` — 6 alternating ink/paper diagonal case study panels + 3D spine bookcase (`contentpilot-ai` & `A1`–`A4` shelf)
  - `03 STACK` — 7 full-bleed sticky technical spreads (`00`–`05` ink surfaces + `06` accent finale)
  - `04 STORY` — 5-panel manga comic spread + 4 tilted editorial off-the-page plates
  - `05 EXPERIENCE` — CHRIST University internship deliverables + prior sprints
  - `06 RECEIPTS` — Serrated receipt cards with stamp animations & external verification links
  - `07 SERVICES` — Full-bleed accent canvas with `mix-blend-multiply` illustration & 4 interactive scopes
  - `08 CONTACT` — Cityscape illustration, quick copy email dispatch, inquiry modal & 3D colophon footer
- **`/work/[slug]`** — Dedicated case study pages for shipped projects
- **`/api/github-stats`** — GitHub REST stats endpoint with fallback telemetry

## Repository Structure

```text
├── public/
│   ├── resume.pdf               # Downloadable/viewable CV
│   ├── art/                     # Optimized manga plates (.webp)
│   └── media/                   # OG poster, portrait, editorial SVG plates, project covers
└── src/
    ├── app/                     # Next.js App Router pages, fonts, styles, API route, SEO metadata
    ├── components/
    │   ├── core/                # MotionContext, LenisProvider, WebGLCanvas, LivingArtCanvas, cursor & rail
    │   ├── layout/              # Header, MenuDrawer, FooterColophon
    │   ├── sections/            # Chapter01..Chapter08, IntermissionBand, PortfolioVolume
    │   └── ui/                  # InquiryModal, MarqueeRibbon / CrossedMarqueePair, ProjectDrawer
    ├── data/                    # Structured Volume 01 content (`portfolio.ts`)
    └── lib/                     # Canonical site config & class helpers
```

## Themes & Motion

- Five switchable ink themes persisted via `localStorage` (`paper`, `blood`, `aged`, `indigo`, `moss`)
- Motion toggle (`ON` / `OFF`) respecting `prefers-reduced-motion` across GSAP, Lenis, cursor, and WebGL canvases

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Typecheck & production build
npm run typecheck
npm run build
npm run start
```
