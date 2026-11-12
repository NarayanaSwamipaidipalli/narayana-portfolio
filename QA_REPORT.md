# Portfolio production QA — 12 November 2026

Continued the existing project; no redesign, personal content changes, deployment,
or push. This directory has no `.git` metadata, so an original Git diff/status
cannot be supplied. Generated `.next/`, `out/` and TypeScript build info were
refreshed by production builds.

## Validation

- Production build: passed, all eight generated pages, static output in `out/`.
- TypeScript and ESLint: passed before final reporting (logs in `qa/reports/`).
- Existing preview at http://localhost:4173 returned HTTP 200 and served rebuilt
  assets. A second server start correctly reported the occupied port; the existing
  server was retained.
- Recovered interaction suite: 103/103 checks passed, repeated after final changes.
- Axe 4.14: zero violating nodes across light/dark, desktop/mobile and open-menu
  states. Gradients produce incomplete automatic contrast results requiring manual
  review; zero violations is not a complete accessibility certification.
- No overflow at 320×640, 360×740, 412×915, 768×1024, 1024×768 and 812×375.
- Screenshots captured at 375, 768 and 1440px in both themes where applicable;
  no browser errors or horizontal overflow. Mobile dark and desktop light hero
  screenshots visually inspected. Keyboard focus, menu focus trap, reduced motion,
  no-JavaScript content and 404 behavior passed interaction checks.

## Lighthouse mobile results

Lighthouse 13.6.0, production static preview, mobile defaults with simulated
throttling. Raw JSON and HTML are kept in `qa/reports/`. Every captured run is
listed; performance is noisy on the shared local machine. These are lab results,
not real-user Core Web Vitals or guarantees of deployed results.

| Report | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `claude-mobile.json` (recovered) | 57 | 100 | 100 | 100 | 4.3s | 2290ms | 0 |
| `before.report.json` (fresh original) | 83 | 100 | 100 | 100 | 3.8s | 300ms | 0 |
| `baseline.json` (fresh original repeat) | 65 | 100 | 100 | 100 | 3.8s | 1210ms | 0 |
| `after.report.json` (reveal change) | 83 | 100 | 100 | 100 | 3.7s | 320ms | 0 |
| `final.json` (final source) | 76 | 100 | 100 | 100 | 0.9s | 1230ms | 0 |
| `final-repeat.json` (final source repeat) | 85 | 100 | 100 | 100 | 0.9s | 610ms | 0 |
| `final-isolated.json` (no competing browser QA) | 92 | 100 | 100 | 100 | 0.9s | 350ms | 0 |

The repeatable improvement is LCP (3.8s to 0.9s), with no measured layout shift.
TBT varies too much to attribute all changes to the optimization.

## Fixes and root causes

- The headline's opacity-zero entrance excluded it from early meaningful paint;
  later animated role text was reported as the LCP candidate. Keep the headline
  visible immediately while preserving its 14px entrance slide and timing. Other
  hero fades and the role rotation remain.
- Repeated scroll reveals created Motion instances and animation work during
  hydration. Use IntersectionObserver plus CSS transitions for these simple
  one-time effects, retaining the same duration, easing, stagger, distance and
  viewport margin. Reduced-motion content now stays visible immediately; the
  existing no-JavaScript fallback remains.
- `npm test` referenced a nonexistent `tests/` directory. It now invokes the
  recovered 103-check Playwright interaction suite in `qa/`.
- Temporary QA dependencies/scripts and the original audit were recovered.
  Added an isolated pinned QA package and lockfile. No application dependencies
  were added or upgraded. Registry install stalled and offline installation lacked
  cached metadata; existing installed QA modules were reused. Lockfile consistency
  was validated using `npm ci --prefix qa --ignore-scripts --offline --dry-run`.
- Added a Lighthouse runner that owns Chrome through Playwright, avoiding Windows
  chrome-launcher `taskkill` cleanup permission errors. Reports from CLI runs were
  still generated successfully before those cleanup warnings.

Fonts already use next/font self-hosting and swap, and current project visuals
are CSS/SVG placeholders. There are no large project raster images to recompress.
The future screenshot component already reserves width/height and uses sizes.

## Links, resume and contact

All section anchors, local assets, social link destinations, safe external-link
attributes and Doxera's configured source URL passed local checks. Attempts to
fetch the GitHub and LinkedIn destinations through the web tool returned cache
misses; external availability was not established and URLs were left unchanged.

`public/resume.pdf` is absent. Download remains disabled with a working email
request fallback; a real PDF download could not be tested. Add the actual PDF and
rebuild. No document was fabricated.

No Web3Forms key is configured. Validation, error summary focus, clipboard copy,
encoded mailto message and honest unsent status passed. No email was sent.
Web3Forms delivery requires configuration and a separate authorized end-to-end
delivery check.

## Remaining warnings

- Set `NEXT_PUBLIC_SITE_URL` before deployment (currently canonical/sitemap use
  localhost). Vercel production hostname is also supported by existing code.
- Mobile TBT remains above the ideal threshold; React/Next and Motion execution
  remain. Lighthouse flags roughly 72KiB unused JS and 14KiB legacy JS, mostly
  framework/library code. Aggressive removal would risk established functionality.
- The small first-party stylesheet remains render-blocking; no unnecessary
  external origins need preconnects. Static font files require no third-party
  runtime font request.
- Playwright's default Chrome launch disables back/forward cache; final reports
  flag this as non-actionable browser-command-line behavior, not a website defect.
- Automated gradient contrast checks remain incomplete; manual review needed.
- The interaction suite assumes the current missing-PDF/mailto configuration;
  adjust it when those deployment inputs change.

## Changed files

- `src/components/ui/Reveal.tsx`
- `src/components/sections/Hero.tsx`
- `src/app/globals.css`
- `package.json`, `.gitignore`, `README.md`
- Added `QA_REPORT.md`
- Added `qa/package.json`, `qa/package-lock.json`, `qa/audit.mjs`
- Preserved original temporary tooling lockfile as `qa/recovered-package-lock.json`
- Recovered `qa/interact.mjs`, `qa/axe.mjs`, `qa/shots.mjs`
- Added measured reports, logs and ignored screenshots under `qa/reports/`

## Vercel deployment (not performed)

1. Put this existing project in your chosen repository when ready; the current
   folder is not a Git checkout. Import that repository in Vercel.
2. Select Next.js, build command `npm run build`, and leave the framework output
   directory default. Keep `output: "export"` in `next.config.ts`.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain. Optionally configure
   `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and add `public/resume.pdf` before building.
4. Deploy only when you choose to. Rebuild after changing public environment
   variables. Check deployed metadata, contact mode, resume and Lighthouse again.

Reference: https://vercel.com/docs/frameworks/full-stack/nextjs
See README for repeatable local QA commands; QA dependencies are not needed by
the production build or static host.
