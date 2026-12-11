# Obaro Destiny Udurie

An experience-first portfolio for a Lagos-based senior full-stack engineer, published at [destinez.github.io](https://destinez.github.io/).

## Page structure

1. Introduction and direct experience/contact links.
2. Production delivery at NPA, APEL, and Africanstreams, followed by the complete career timeline.
3. Selected public code, explicitly labelled as explorations rather than finished commercial products.
4. About, toolkit, education, and contact/relocation information.

The page uses normal document scrolling. Mobile layouts stack without fixed-height scenes or scroll snapping. The mobile navigation is a keyboard-accessible disclosure with Escape support. Reduced-motion preferences disable the entrance animation and smooth scrolling.

## Stack and content

- React, TypeScript, Vite, and Tailwind CSS.
- Locally bundled Outfit, Instrument Serif, and IBM Plex Mono fonts.
- Lightweight SVG/CSS illustrations; no canvas or animation runtime.
- `src/data/content.ts`: original CV/profile facts, dates, and contact details.
- `src/data/portfolio.ts`: concise career summaries, toolkit, and curated public repositories.
- `src/App.tsx`: page sections and mobile navigation.
- `src/index.css`: layout, responsive styles, reduced-motion and print styles.

Keep client work separate from public repositories. Do not describe an experimental project as a production deployment or add unverified live-demo links. Client code remains private; do not add a phone number.

## Development

Use Node.js 22, matching CI. No pre-commit hooks are configured.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

Tests render the actual React page and check career coverage, experience priority, honest project labels, navigation targets, and contact/external links. The production build includes TypeScript checking and writes static files to `dist/`.

## Deploy

Pull requests run tests and a production build. Merging to `main` runs `.github/workflows/deploy.yml`, which builds, tests, and deploys `dist/` to GitHub Pages. Opening a PR does not deploy it.

Pages settings must use **Build and deployment → Source → GitHub Actions**. This is a GitHub user site, so Vite’s base is `/`.
