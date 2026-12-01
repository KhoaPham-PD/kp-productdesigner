# Khoa Pham portfolio — React + Vite

React 19 with JSX components, data-driven Career Journey and build-time HTML
prerendering. The production HTML is hydrated by React; deployment is still
static and needs no Node server. Webflow and jQuery are not used.

## Run

```sh
npm ci
npm run dev
npm run build
npm run preview
npm run lint
```

Deploy `dist/`. Both `/` and `/en` are generated, with absolute asset paths.

## Files to edit

| Area | JSX/content | CSS |
|---|---|---|
| Home page composition | `src/pages/HomePage.jsx` | `src/styles/portfolio-layout.css` |
| Header | `src/components/SiteHeader.jsx` | `portfolio-layout.css`, `site-overrides.css` |
| Loader | `src/components/PageLoader.jsx` | `portfolio-layout.css`, `site-overrides.css` |
| Hero | `src/components/HeroSection.jsx` | `portfolio-layout.css`, `site-overrides.css` |
| Contour | `src/components/ContourSection.jsx` | `contour-section.css` |
| About / Info | `src/components/AboutSection.jsx` | `about-section.css` |
| Career | `src/components/CareerJourneySection.jsx`, `src/data/careerJourney.js` | `career-journey.css` |
| Footer | `src/components/SiteFooter.jsx` | `portfolio-layout.css`, `site-overrides.css` |
| Privacy | `src/components/PrivacyModal.jsx` | `portfolio-layout.css`, `animation-states.css` |
| Back to top | `src/components/BackToTopButton.jsx` | `back-to-top-button.css` |

All CSS files in the table live in `src/styles/`. Shared element defaults are in
`element-defaults.css`, browser normalization in `browser-normalize.css`,
viewport scaling in `responsive-scale.css`, and Lenis rules in `smooth-scroll.css`.
`src/main.jsx` imports the stylesheet cascade in its original order.

- `src/main.jsx`: client entry, hydration and development StrictMode.
- `src/entry-server.jsx`: React render function used only during build.
- `scripts/finalize-build.mjs`: inserts prerendered markup, creates `/en` and removes the temporary renderer.
- `src/hooks/usePortfolioEffects.js`: initializes page effects once per mount.
- `src/animations/`: named effect modules and cleanup scope for GSAP, SplitText, canvas, observers, timers and events.
- `public/`: fonts, images, favicon, unchanged animation vendor files and hero scene.
- `archives/`: preserved case-study images and earlier audit records; excluded from deployment.
- `reports/react-migration/`: performance and runtime comparison data.

The canvas/SplitText animations use scoped DOM effects, with no React state
updates on each animation frame. Cleanup also covers StrictMode, quick
unmount/remount and development refresh. The WebGL background is shared during
StrictMode's probe and disposed after pending vendor initialization completes.

## Browser and performance checks

Use Node 22+ for the built-in WebSocket-based QA scripts. Start a separate Chrome
instance, then run the checks against the dev or preview server:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/portfolio-qa-chrome about:blank
npm run qa
QA_LAYOUT_ONLY=1 QA_OUTPUT=/tmp/portfolio-responsive npm run qa
QA_LIFECYCLE=1 QA_OUTPUT=/tmp/portfolio-lifecycle npm run qa
QA_ORIGIN=http://127.0.0.1:4173 npm run qa
QA_ORIGIN=http://127.0.0.1:4173 npm run perf
```

`qa` checks 1440px, 834px and 390px interactions, React ownership/hydration,
canvas/panel counts, loader, wave, contour pointer response, About image,
Chroma reveal, Back to top timing, navigation, Privacy modal, favicon and
runtime/asset errors. Layout mode adds 375, 479, 480, 767, 768, 991, 992, 1280
and 1920px. Lifecycle mode uses a development-only fixture and verifies owned
resources return to zero after unmount.

Run browser/performance checks sequentially; they use the same debug tab.
Screenshots, computed styles and JSON are saved under `QA_OUTPUT` (default
`/tmp/portfolio-browser-qa` or `/tmp/portfolio-performance`). The performance
script takes the median of three cold-cache runs per desktop/mobile profile.
It records browser lab metrics and does not generate a Lighthouse score or field INP.

See `REACT-MIGRATION.md` and `PERFORMANCE-REPORT.md` for results. Earlier cleanup
and standalone migration documents describe historical stages of this project.

## Project detail pages

Use the existing `/cms` page as the baseline for future case studies. Follow
[the approved project detail pattern](docs/project-detail-pattern.md) for layout,
tables, typography, colors, and scroll animation behavior.

The shared project detail renderer is `src/pages/ProjectDetailPage.jsx`, with
content in `src/data/projectDetails.json`. `/cms` retains its tailored content
and shares `ProjectSection` and `useProjectEffects` with the other pages.
The build prerenders `/nobiware`, `/solidchart`, `/otp`, `/doctor`,
`/tipping`, `/nuti`, `/pepsi`, and `/laclocvang` as well as `/cms`.
Source content and image provenance are documented in
[project detail sources](docs/project-detail-sources.md).

For project-specific browser checks, use a preview server on port 4180 and
Chrome with remote debugging on port 9223, then run:

```sh
node scripts/project-pages-qa.mjs
```

`QA_ORIGIN`, `QA_DEBUG_PORT`, and `QA_OUTPUT` override those QA defaults.
