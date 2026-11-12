# Narayana Swami — Portfolio

Personal developer portfolio built with Next.js, TypeScript, Tailwind CSS and
Motion. Includes real project screenshots, accessible fullscreen galleries and
a persistent Light/Dark toggle. First-time visitors get Light regardless of
device preference; returning visitors keep their saved choice.

## Production preview and QA

This portfolio uses Next.js static export. `npm run build` creates `out/`;
`npm run preview` serves it at http://localhost:4173. Do not use `next start`.
On Windows PowerShell with restricted execution policy, use `npm.cmd`.

QA requires Node 22.19+ (Lighthouse 13), installed Google Chrome, and separate
development-only dependencies. They are not included in the hosted website.

```sh
npm ci
npm ci --prefix qa
npm run build
npm run preview
# In another terminal:
npm test
npm --prefix qa run accessibility
npm --prefix qa run screenshots
npm --prefix qa run audit -- mobile
```

Run Lighthouse without other browser QA jobs running for less CPU noise.
Reports are written to `qa/reports/`. The interaction suite currently verifies
the unconfigured contact/resume fallbacks; revise those assertions when adding
a resume or enabling Web3Forms. No real contact message is sent by these tests.
See [QA_REPORT.md](QA_REPORT.md) for measured results and limitations.

## Real photos and screenshot galleries

Hero and About use the supplied portrait. Aveno has three Android phone captures;
Doxera has four desktop captures. Select a screenshot to open its full-viewport
preview. Arrow keys or the previous/next buttons browse the gallery; Escape or
the close button dismisses it. Screenshot links also work without JavaScript.

Images are prepared locally as responsive WebP variants. This works with the
existing static export and needs no hosted image optimizer. Preview code loads
only when used; gallery images load lazily with reserved dimensions.

```sh
# Recreate the already-reviewed crops, privacy masks and responsive images:
npm run prepare:images
# Verify the public assets (also runs automatically before builds):
node scripts/check-images.mjs
# After build + preview, run gallery interaction/accessibility checks:
node qa/galleries.mjs
```

Untouched originals are preserved in `.private-assets/images/`, outside `public`
and ignored by Git. **Do not upload that private folder.** The original public
filenames now contain sanitized copies too, so direct URLs cannot bypass the
redactions. Metadata, browser tabs, personal document names/previews and account
details were removed or covered with opaque pixels. No generated images or
replacement documents were used.

`prepare:images` uses the preserved private inputs and the explicit crop/mask
coordinates in `scripts/prepare-images.mjs`; it never overwrites the private
backups. A new/replacement capture needs its own source backup and a fresh
review of those coordinates before preparing it. Do not blindly regenerate the
hash manifest for unreviewed images. Builds verify hashes of all reviewed public
images and reject changed or additional images pending review. Private source
files are needed only to reprocess images, not to build or host the website.

See [IMAGE_GALLERIES_REPORT.md](IMAGE_GALLERIES_REPORT.md) for this update's results.

## Deployment configuration

Keep `output: "export"` for free static hosting. In Vercel, import your repository,
select the Next.js preset, and use `npm run build`; keep the framework's output
directory default. Vercel supports Next.js static exports.

Before the production build, set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain
to generate correct canonical, sitemap, robots and sharing URLs. Vercel's
`VERCEL_PROJECT_PRODUCTION_URL` is also supported automatically.

Optional setup:

- Add your actual PDF as `public/resume.pdf` and rebuild to enable downloads.
- Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to enable browser-based contact delivery;
  without it, the form prepares an email in the visitor's email application.
- Rebuild after changing any `NEXT_PUBLIC_*` setting; these values are embedded
  in the static output.

After deploying, rerun QA with `BASE_URL` set to the deployed URL and verify
canonical URLs, the resume and contact delivery. No deployment was performed
during local QA.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to self-host Inter, Space Grotesk and JetBrains Mono.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
