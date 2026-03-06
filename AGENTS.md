# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Build & Dev Commands

All commands should be run from the `pro/` directory using npm.

- `npm run dev` — Start the dev server (http://localhost:3000) with hot reload
- `npm run build` — Production build
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint (v9, flat config with next/core-web-vitals)

There is no test runner configured yet. If tests are added, update this section.

## Architecture

- **Framework**: Next.js 16.1.6 with React 19, using the **App Router** (`src/app/`)
- **Language**: JavaScript (no TypeScript). Path alias `@/*` maps to `./src/*` via `jsconfig.json`.
- **Styling**: Tailwind CSS v4 via PostCSS. Custom theme tokens (colors, fonts) are defined in `src/app/globals.css` using `@theme inline`.
- **Fonts**: Geist Sans and Geist Mono loaded via `next/font/google` in `src/app/layout.js`.

## Key Files

- `src/app/layout.js` — Root layout: sets fonts, metadata, and wraps all pages.
- `src/app/page.js` — Home page (the `/` route).
- `src/app/globals.css` — Global styles and Tailwind theme configuration.
- `next.config.mjs` — Next.js config (currently empty).
- `eslint.config.mjs` — ESLint flat config extending `eslint-config-next/core-web-vitals`.

## Conventions

- This project uses the App Router pattern. New routes go in `src/app/<route>/page.js`. Layouts, loading states, and error boundaries follow the Next.js file conventions (`layout.js`, `loading.js`, `error.js`).
- Use the `@/` import alias for all internal imports (e.g., `import Foo from "@/components/Foo"`).
- Tailwind v4 is configured via CSS (`@import "tailwindcss"` in globals.css), not via a `tailwind.config.js` file.
