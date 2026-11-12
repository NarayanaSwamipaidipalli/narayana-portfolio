# Real-image integration

Continued the existing portfolio. Personal copy, project descriptions, project
status and links are unchanged. No image was generated or replaced with stock.
Nothing was pushed or deployed. This folder still has no Git metadata, so there
is no original Git diff to report.

## What changed

- Supplied profile portrait added to Hero and About, using the existing borders,
  typography, theme tokens and entrance/reveal animations.
- Four real Doxera captures shown in a responsive desktop gallery, with the
  browser tabs, bookmarks and address bar cropped out.
- Three real Aveno captures shown in Android phone frames. The mobile shelf
  scrolls horizontally; tablet/desktop show all three together. Each remains
  reachable by keyboard, touch and its full-screen preview.
- Full-viewport previews include previous/next buttons, arrow-key navigation,
  wraparound, Escape, backdrop dismissal, focus trapping/return and scroll lock.
  Native modal dialogs make the background inert. Preview code loads on demand.
  Without JavaScript, links still open the sanitized image directly.
- Static WebP srcsets, explicit dimensions, async decoding, lazy gallery loading
  and an eager small hero portrait keep the site compatible with free static
  hosting. No application or QA dependency was added.

## Privacy review and processing

Untouched originals are preserved in `.private-assets/images/`, outside public
hosting and ignored by Git. Existing `public/images` filenames now contain
sanitized copies as well: hiding details only in the gallery would leave the
original direct URLs exposed.

- Doxera: removed all browser chrome; masked account avatar/name/plan indicators,
  account identity/email, user identifier, membership values, authentication
  values, storage values and private billing/payment details.
- Aveno: removed the device status bar; concealed personal filenames, document
  thumbnails (including resume/certificate/document contents) and reading dates.
  Masks are opaque and applied to pixels before generating any public variants.
- Stripped EXIF/XMP/IPTC metadata from all 32 public source/variant files.
- Visually inspected all eight originals and the redacted account, billing,
  library and recent images; reviewed desktop/mobile galleries and previews.
- Verified that all 32 exported images exactly match the reviewed hash manifest
  and that no private source folder is exported.

The image-preparation script checks original dimensions before using fixed
redaction coordinates. It retains private backups and creates reproducible
public images. The prebuild check rejects changed or additional public images
pending review. New captures require a new coordinate/privacy review; hashes
are not a replacement for that review.

## Image sizes

The eight originals total **1,397,249 bytes**. Their largest WebP versions total
**328,824 bytes**, approximately **76% smaller**. All 24 responsive variants
together total 545,224 bytes, but a browser selects one appropriate variant per
displayed image.

- Portrait: 96/192/400px; approximately 1.6–9.7 KiB.
- Doxera: 480/960/1560px; approximately 5.8–70.2 KiB.
- Aveno: 240/480/945px; approximately 3.0–55.3 KiB.

## Test results

- Production build: passed, all eight static pages generated.
- ESLint and TypeScript: passed.
- Existing portfolio interactions: **104/104 passed**. Updated the obsolete
  placeholder and no-links assumptions. Page-overflow checks now distinguish the
  intentional mobile screenshot shelf; every shelf item is tested as reachable.
- Gallery suite: **238/238 passed**, at 320, 375, 768, 812 (landscape) and 1440px.
  Covers all seven images, full-viewport sizing, decoded responsive images,
  navigation/wraparound, keyboard focus, closing, scroll restoration, 200% text
  and no-JavaScript links. Preview checks also cover both themes.
- Axe: zero page violations in light/dark desktop/mobile and menu states;
  zero preview violations in both themes at 375px and 1440px. Existing gradient
  backgrounds still produce incomplete automatic contrast results; this is not
  a complete accessibility certification.
- No runtime or HTTP errors in gallery checks. No unintended page overflow.
- Post-integration Lighthouse mobile audit: **100 Performance / 100 Accessibility /
  100 Best Practices / 100 SEO**. LCP 0.9s, total blocking time 90ms and CLS 0.
  This is one local lab run with simulated mobile throttling; scores vary with
  machine load and are not a guarantee of deployed or real-user performance.
  Raw results: `qa/reports/with-real-images.json` and `with-real-images.html`.

Evidence: `qa/reports/images-build.log`, `images-lint.log`,
`images-typecheck.log`, `images-interactions-final.log`,
`images-accessibility.log`, `images-privacy.log`, `galleries.log` and
`qa/reports/galleries/` (checks, preview axe results and screenshots).

## Files changed

Application:

- `src/components/sections/Hero.tsx`
- `src/components/sections/About.tsx`
- `src/components/sections/projects/ProjectCard.tsx`
- Added `src/components/sections/projects/ProjectGallery.tsx`
- Added `src/components/sections/projects/ScreenshotPreview.tsx`
- Added `src/components/ui/ResponsiveImage.tsx`
- `src/content/projects.ts`
- Added `src/content/media.ts` and generated `media.json`

Assets and tooling:

- Sanitized all eight supplied files under `public/images/`.
- Added 24 WebP variants under `public/images/optimized/`.
- Preserved original files under ignored `.private-assets/images/`.
- Added `scripts/prepare-images.mjs`, `scripts/check-images.mjs` and generated
  `scripts/image-hashes.json`.
- `package.json`, `.gitignore`, `README.md`.
- `qa/interact.mjs`, `qa/package.json`; added `qa/galleries.mjs` and QA artifacts.
- Added this report. Generated `out/`, `.next/` and TypeScript build info refreshed.

## Remaining configuration

The existing build warnings still apply: production site URL is unset, resume
PDF is absent and contact uses the email-app fallback without a Web3Forms key.
No personal data was invented to resolve these. Deploy only when authorized;
upload the static `out/` output, never the private-originals folder. README
contains the existing Vercel instructions and local image/QA commands.
