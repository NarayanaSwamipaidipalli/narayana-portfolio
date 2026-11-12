// Runs before `next build` (npm "prebuild"). Prints a short, honest summary of
// what the build will and will not include. It never fails the build.
import { existsSync } from "node:fs";
import { join } from "node:path";
import nextEnv from "@next/env";

const root = process.cwd();
// Load .env, .env.production, .env.local the same way Next.js does.
nextEnv.loadEnvConfig(root, false, { info() {}, error: console.error });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  process.env.CF_PAGES_URL ||
  "";
const hasResume = existsSync(join(root, "public", "resume.pdf"));
const hasFormKey = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY);

const rows = [
  siteUrl
    ? ["ok", "Site URL", siteUrl]
    : [
        "warn",
        "Site URL",
        "NEXT_PUBLIC_SITE_URL is not set — canonical, Open Graph and sitemap URLs will use http://localhost:3000",
      ],
  hasResume
    ? ["ok", "Resume", "public/resume.pdf found — download buttons enabled"]
    : ["warn", "Resume", 'public/resume.pdf not found — the page shows "Request by email" instead'],
  hasFormKey
    ? ["ok", "Contact form", "Web3Forms key set — messages are sent from the page"]
    : ["info", "Contact form", "no NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY — the form opens the visitor's email app (mailto)"],
];

const mark = { ok: "✓", warn: "!", info: "i" };
console.log("\n[portfolio] build configuration");
for (const [level, label, detail] of rows) {
  console.log(`  ${mark[level]} ${label.padEnd(13)} ${detail}`);
}
console.log("");
