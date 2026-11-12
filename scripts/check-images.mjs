// Fail closed if a public image was replaced after the privacy review.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const hashes = JSON.parse(readFileSync(resolve(root, "scripts/image-hashes.json"), "utf8"));
for (const [path, expected] of Object.entries(hashes)) {
  const actual = createHash("sha256").update(readFileSync(resolve(root, path))).digest("hex");
  if (actual !== expected) throw new Error(`${path} changed. Review and sanitize it before updating the image manifest.`);
}
for (const file of readdirSync(resolve(root, "public/images"), { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const path = relative(root, resolve(file.parentPath ?? file.path, file.name)).replaceAll("\\", "/");
  if (!hashes[path]) throw new Error(`${path} has not been reviewed for public use.`);
}
console.log(`[images] ${Object.keys(hashes).length} reviewed public assets verified`);
