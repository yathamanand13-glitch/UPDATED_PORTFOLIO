# Yatham Anand — Personal Portfolio

A Swiss-editorial, responsive, and content-driven personal portfolio built for **Yatham Anand**, a final-year Computer Science Engineering student focused on Software Engineering, Web Development, Cloud Computing, and Artificial Intelligence.

---

## Project Overview

- **Design System:** High-contrast `#000000` / `#101010` / `#171311` surfaces with `#FEEDCA` / `#C7BBAA` typography and controlled `#FF2400` / `#E34234` / `#FF4F00` accents.
- **Typography:** `Outfit` (display), `Plus Jakarta Sans` (body), and `JetBrains Mono` (tabular metrics and indices).
- **Content-Separated Architecture:** Every portfolio section reads dynamically from typed modules in `src/data/` through `src/services/portfolioRepository.ts` and `src/hooks/usePortfolioData.ts`.
- **Dynamic Controls:** Supports visibility toggles (`visible: true | false`), section-level visibility switches (`src/data/siteConfig.ts`), automatic chronological sorting, and fallback-safe rendering for media and documents.

---

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** `motion` (`motion/react`) with `prefers-reduced-motion` support
- **Icons:** `lucide-react`

---

## Folder Structure

```text
├── public/
│   ├── assets/
│   │   ├── certificates/      # Optional certificate images
│   │   ├── documents/         # Resume PDF (Yatham_Anand_Resume.pdf)
│   │   ├── profile/           # Optimized Hero portrait (portrait.webp / portrait.png)
│   │   └── projects/          # Optional project screenshots
│   ├── favicon.svg            # Monogram SVG favicon
│   └── robots.txt             # Search crawler instructions
├── src/
│   ├── components/            # Section UI components & Resume/Project modals
│   ├── data/                  # Centralized portfolio content & siteConfig.ts
│   ├── hooks/                 # usePortfolioData, useActiveSection
│   ├── services/              # PortfolioRepository abstraction
│   ├── styles/                # Design system CSS variables (tokens.css)
│   ├── types/                 # Strict TypeScript portfolio schemas
│   ├── utils/                 # Validation, chronological sorting, smooth scroll
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                 # SEO meta tags, Open Graph, Twitter cards, JSON-LD
├── PORTFOLIO_UPDATE_GUIDE.md  # Step-by-step content maintenance guide
└── DEPLOYMENT_GUIDE.md        # Render, Vercel, and Netlify publishing guide
```

---

## Installation

Ensure Node.js 18+ (recommended Node.js 20 LTS) and npm are installed:

```bash
npm install
```

---

## Development Commands

```bash
# Start local development server on port 3000
npm run dev

# Run TypeScript type check
npm run lint

# Build production static bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Build Instructions

1. Run TypeScript validation and build the production bundle:
   ```bash
   npm run lint && npm run build
   ```
2. Verify that `dist/` contains:
   - `index.html`, `favicon.svg`, `robots.txt`
   - `assets/` (compiled JS chunks and CSS)
   - `assets/profile/portrait.webp`
   - `assets/documents/Yatham_Anand_Resume.pdf`
3. Optionally set `VITE_SITE_URL` (for example, `VITE_SITE_URL=https://your-domain.com`) before running `npm run build` to automatically emit `dist/sitemap.xml`, a `Sitemap:` entry in `dist/robots.txt`, and an absolute canonical URL.

---

## Deployment Instructions

This project compiles to a static single-page application in `dist/` and can be published directly to **Vercel**, **Netlify**, or **Render** (Static Site). See [`DEPLOYMENT_GUIDE.md`](./DEPLOYMENT_GUIDE.md) for platform-specific setup steps, and [`PORTFOLIO_UPDATE_GUIDE.md`](./PORTFOLIO_UPDATE_GUIDE.md) for updating portfolio content.
