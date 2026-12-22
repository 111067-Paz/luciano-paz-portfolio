# Luciano Paz — Web Portfolio

Personal developer portfolio built with **Angular 22** (Standalone, Signals, Zoneless), **Tailwind CSS v4**, bilingual **ES / EN** i18n, **Light / Dark** theme toggle, and automated **GitFlow CI/CD** ready for **Vercel**.

## Tech Stack

- **Framework:** Angular 22 (Standalone Components, Signals, Zoneless change detection, lazy-loaded routes)
- **Styling:** Tailwind CSS v4 + CSS design tokens (Dark Graphite Engineering & Light Paper Editorial)
- **Testing:** Vitest (`@angular/build:unit-test`)
- **SEO & Accessibility:** Semantic HTML5, WCAG AA contrast, JSON-LD `Person`, Open Graph, `robots.txt`, `sitemap.xml`, `prefers-reduced-motion`
- **Hosting:** Vercel (`vercel.json` SPA rewrites + security headers)

## Local Development

```bash
npm install
npm start          # http://localhost:4200
npm run typecheck  # TypeScript check
npm run test:ci    # Run Vitest suite once
npm run build      # Production build
```

## Updating Personal Assets & Projects

- **Profile photo:** Save your image as `public/assets/photo.webp` and set `photoUrl: '/assets/photo.webp'` in `src/app/core/data/profile.data.ts`.
- **CV / Resume PDF:** Save your PDF as `public/assets/cv/Luciano-Paz-CV.pdf` and set `cvUrl: '/assets/cv/Luciano-Paz-CV.pdf'` in `src/app/core/data/profile.data.ts`. The download button appears automatically.
- **Projects:** Add or edit entries in `src/app/core/data/projects.data.ts`.

## GitFlow & CI/CD Workflows

Three GitHub Actions workflows live in `.github/workflows/`:

1. **`branching-name-check.yml`** — Validates GitFlow branch naming on PRs to `develop` or `main`:
   - `feature/*`, `fix/*`, `main` → `develop`
   - `release/*`, `hotfix/*` → `main`
2. **`verify.yml`** — Runs `npm ci`, `typecheck`, `Vitest`, and production `build` on every PR to `develop` or `main`.
3. **`release-tag.yml`** — Runs on push to `main`, verifies checks, and creates tag `v<version>` from `package.json`. Vercel automatically deploys `main` to production and PRs to Preview URLs.
