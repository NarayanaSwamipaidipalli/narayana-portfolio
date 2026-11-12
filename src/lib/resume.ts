import fs from "node:fs";
import path from "node:path";

/**
 * Resolved at build time: the site is statically exported, so this runs once
 * during `next build`. Drop a PDF at `public/resume.pdf` and rebuild to
 * enable every "Download Resume" button. Until then the page shows a
 * "request by email" fallback instead of a link that would 404.
 */
export function hasResume(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
}
