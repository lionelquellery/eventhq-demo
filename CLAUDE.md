# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Build & Dev Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm start` — serve production build

No test runner or linter is configured.

## Architecture

Next.js 16 App Router project ("EventHQ") — a demo ticket-tracking SaaS with RudderStack event tracking integration.

**Client/Server split:** Pages and layout are server components. Interactive pieces (like `TicketPurchaseSimulation`) use `'use client'` and live in `src/components/`.

**RudderStack tracking:** `src/lib/rudderstack.ts` wraps `window.rudderanalytics.track()`. The SDK is expected to be loaded externally (not yet wired up). All tracking calls go through `trackTicketPurchase()`.

**Styling:** Pure CSS with dark theme, glass-morphism panels. Global styles and CSS variables in `src/app/globals.css`. No Tailwind.

**Data:** All data is currently hardcoded mock data (no database, no API routes).

**Path alias:** `@/*` maps to `./src/*`.

## Next.js 16 Gotchas

- Dynamic route params are async: `params: Promise<{ id: string }>` — must `await` before use.
- Read docs in `node_modules/next/dist/docs/` before using any Next.js API — this version has breaking changes from training data.
