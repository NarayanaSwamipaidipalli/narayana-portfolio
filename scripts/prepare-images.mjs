// Deterministic edits only: preserve the real captures, cover private pixels,
// crop browser chrome, strip metadata and encode static responsive WebP files.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const sources = [
  { key: "profile", path: "profile/profile-photo.png", width: 400, height: 400, sizes: [96, 192, 400], masks: [] },
  ...["home", "tools", "billing", "account"].map((name) => ({
    key: `doxera-${name}`, path: `doxera/doxera-${name}.png`, width: 1920, height: 1020,
    crop: { left: 180, top: 150, width: 1560, height: 870 }, sizes: [480, 960, 1560],
    masks: [
      // Avatar, account name and subscription badge in every app header.
      [1410, 160, 315, 62],
      ...(name === "billing" ? [
        [273, 505, 345, 47], // Current subscription and status.
        [445, 617, 95, 28], [720, 616, 130, 54], [1000, 616, 140, 30],
        [1245, 530, 405, 99], // Connected payment information.
        [1245, 685, 405, 42], // Billing date and amount.
      ] : []),
      ...(name === "account" ? [
        [350, 488, 485, 91], // Avatar, full name, email and verification status.
        [1320, 508, 110, 50], // Current account plan.
        [375, 681, 340, 56], // Sign-in provider.
        [1098, 652, 34, 26], [782, 681, 350, 56], // Account storage usage.
        [1190, 681, 345, 60], // Membership date and user identifier.
        [350, 982, 560, 38], // Personal information field at bottom of capture.
      ] : []),
    ],
  })),
  { key: "aveno-library", path: "aveno/aveno-library.jpeg", width: 945, height: 2048,
    crop: { left: 0, top: 112, width: 945, height: 1936 },
    sizes: [240, 480, 945], masks: [
      [0, 0, 945, 112], // Device status / network details.
      [74, 412, 229, 339], [330, 431, 537, 65], // Continue-reading document preview and title.
      [40, 826, 235, 355], [315, 826, 240, 355], [588, 826, 240, 355], [865, 826, 80, 355],
      [32, 1220, 913, 92], // Filenames in horizontal shelf.
      [34, 1618, 540, 195], [585, 1618, 360, 14], [585, 1780, 360, 33],
    ] },
  { key: "aveno-recent", path: "aveno/aveno-recent.jpeg", width: 945, height: 2048,
    crop: { left: 0, top: 112, width: 945, height: 1936 },
    sizes: [240, 480, 945], masks: [
      [0, 0, 945, 112],
      // Each complete thumbnail and document title/date is irreversibly covered.
      ...[300, 557, 813, 1071, 1329, 1583].flatMap((top, index) => [
        [34, top, 150, 217],
        [208, top + (index === 0 ? 32 : 43), 642, index === 0 ? 148 : 130],
      ]),
    ] },
  { key: "aveno-settings", path: "aveno/aveno-settings.jpeg", width: 945, height: 2048,
    crop: { left: 0, top: 112, width: 945, height: 1936 },
    sizes: [240, 480, 945], masks: [[0, 0, 945, 112]] },
];

const hashes = {};
const media = {};
const digest = (buffer) => createHash("sha256").update(buffer).digest("hex");
const save = (path, buffer) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, buffer);
  hashes[path.slice(root.length + 1).replaceAll("\\", "/")] = digest(buffer);
};

for (const item of sources) {
  const publicPath = resolve(root, "public/images", item.path);
  const privatePath = resolve(root, ".private-assets/images", item.path);
  // Never overwrite preserved originals on subsequent runs.
  if (!existsSync(privatePath)) {
    mkdirSync(dirname(privatePath), { recursive: true });
    copyFileSync(publicPath, privatePath);
  }
  const input = readFileSync(privatePath);
  const meta = await sharp(input).metadata();
  if (meta.width !== item.width || meta.height !== item.height) {
    throw new Error(`${item.key}: unexpected dimensions; review redaction coordinates before publishing`);
  }
  let sanitized = input;
  if (item.masks.length) {
    // Opaque rectangles, never blur: no original detail survives in masked areas.
    const fill = item.key.startsWith("aveno") ? "#dfe4ed" : "#e2e8f0";
    const rectangles = item.masks.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`).join("");
    const overlay = Buffer.from(`<svg width="${item.width}" height="${item.height}">${rectangles}</svg>`);
    sanitized = await sharp(input).composite([{ input: overlay }]).png().toBuffer();
  }
  let pipeline = sharp(sanitized);
  if (item.crop) pipeline = pipeline.extract(item.crop);
  const clean = await pipeline.png().toBuffer();
  const dimensions = await sharp(clean).metadata();
  // The old public URLs must be safe too, since Next copies ALL public files.
  save(publicPath, await (item.path.endsWith(".png") ? sharp(clean).png() : sharp(clean).jpeg({ quality: 92 })).toBuffer());
  const variants = [];
  for (const width of item.sizes) {
    const path = `public/images/optimized/${item.key}-${width}.webp`;
    const buffer = await sharp(clean).resize({ width, withoutEnlargement: true }).webp({ quality: 85, effort: 6 }).toBuffer();
    save(resolve(root, path), buffer);
    variants.push({ src: path.replace(/^public/, ""), width, bytes: buffer.length });
  }
  media[item.key] = { width: dimensions.width, height: dimensions.height, variants };
  console.log(`${item.key}: ${variants.map((v) => `${v.width}px ${(v.bytes / 1024).toFixed(1)}KiB`).join(", ")}`);
}
writeFileSync(resolve(root, "src/content/media.json"), JSON.stringify(media, null, 2) + "\n");
writeFileSync(resolve(root, "scripts/image-hashes.json"), JSON.stringify(hashes, null, 2) + "\n");
