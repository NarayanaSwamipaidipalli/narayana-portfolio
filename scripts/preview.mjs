// Zero-dependency static server for the exported site (`npm run preview`).
// `next start` does not work with `output: "export"`, so this serves `out/`
// the way a static host would: clean URLs, 404.html fallback, gzip.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { createGzip } from "node:zlib";

const root = resolve(process.cwd(), "out");
const port = Number(process.env.PORT) || 4173;

if (!existsSync(root)) {
  console.error('No "out" directory found. Run "npm run build" first.');
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".webmanifest": "application/manifest+json",
};
const compressible = new Set([".html", ".js", ".css", ".json", ".txt", ".xml", ".svg"]);

function resolveFile(urlPath) {
  const safePath = normalize(decodeURIComponent(urlPath)).replace(/^([/\\]|\.\.)+/, "");
  const base = join(root, safePath);
  if (!base.startsWith(root)) return null;
  for (const candidate of [base, `${base}.html`, join(base, "index.html")]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  let file = resolveFile(pathname);
  let status = 200;
  if (!file) {
    file = join(root, "404.html");
    status = 404;
    if (!existsSync(file)) {
      response.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
      return;
    }
  }

  const extension = extname(file);
  const headers = {
    "Content-Type": types[extension] ?? "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    // Hashed build assets never change; everything else is revalidated.
    "Cache-Control": pathname.startsWith("/_next/static/")
      ? "public, max-age=31536000, immutable"
      : "public, max-age=0, must-revalidate",
  };

  const acceptsGzip = /\bgzip\b/.test(String(request.headers["accept-encoding"] ?? ""));
  if (acceptsGzip && compressible.has(extension)) {
    response.writeHead(status, { ...headers, "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
    createReadStream(file).pipe(createGzip()).pipe(response);
  } else {
    response.writeHead(status, headers);
    createReadStream(file).pipe(response);
  }
}).listen(port, () => {
  console.log(`Serving ./out at http://localhost:${port}  (Ctrl+C to stop)`);
});
