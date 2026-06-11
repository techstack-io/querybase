# Querybase — Landing Page

A landing page for Querybase, built with **Next.js (App Router) + Tailwind CSS v4 + TypeScript**.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4** — CSS-first config in `app/globals.css` (`@import "tailwindcss"` + `@theme`). No `tailwind.config.js`.
- **next/font** — Fraunces (display), IBM Plex Sans (body), IBM Plex Mono (data/labels), self-hosted at build time.

## Structure

```
app/
  layout.tsx     fonts + metadata
  globals.css    theme tokens, keyframes, base styles
  page.tsx       composes the sections
components/
  Navbar.tsx
  Hero.tsx
  DemandField.tsx   the clustered "demand field" SVG (server component)
  Problem.tsx
  HowItWorks.tsx
  Vision.tsx
  SiteFooter.tsx    closing CTA + footer
  Container.tsx / Eyebrow.tsx / Button.tsx / Logo.tsx   shared primitives
```

## Notes

- **Brand tokens** live as Tailwind theme colors in `globals.css` (`--color-leaf`, `--color-lime`, `--color-forest`, …), so they're usable as `bg-leaf`, `text-ink`, `border-line`, etc.
- **DemandField** lays out its question nodes deterministically (seeded, no `Math.random`) so server and client markup match. The staggered pop-in is pure CSS and is disabled under `prefers-reduced-motion`.
- CTA links (`Connect your website`) currently point to the `#connect` anchor — wire them to your real signup/onboarding flow.
