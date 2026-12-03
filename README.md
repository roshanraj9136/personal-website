# Roshan Raj — personal portfolio

A dark, responsive portfolio for Roshan’s systems, web, and applied ML work. Built with Next.js, React, and TypeScript.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. On Windows, run from the actual repository directory rather than a junction to it; Next.js and Vitest resolve the real filesystem path.

## Content and design

- `src/content/site.ts`: project facts, contact details, résumé, education, and skills.
- `src/components/portfolio/Portfolio.tsx`: page sections, project summaries, filters, navigation, and email copying.
- `src/components/portfolio/ProjectVisual.tsx`: decorative project illustrations, not product screenshots or live data.
- `src/app/globals.css`: typography, charcoal/violet palette, responsive layouts, focus states, and reduced-motion styles.

The hero sculpture is a pre-rendered mathematical knot served as a local WebP. Visitors do not need WebGL. Regenerate it, the social preview, and the favicon with `npm run generate:art`.

The project content is server-rendered. Project details use native disclosure elements and remain usable without JavaScript. JavaScript adds category filters, the mobile menu, active navigation, and email copying.

## Verification

```sh
npm run lint
npm test
npm run verify:render
```

The render check builds and launches an isolated production server on an available port, then verifies desktop and mobile layouts, keyboard navigation, filtering, disclosures, contact actions, the résumé, reduced motion, and browsing without JavaScript. It stops only the server it started. Screenshots and a JSON report are written to `tests/shots/` (gitignored).

To check an already running site, set `VERIFY_URL` before running `node tests/verify-render.mjs`.
