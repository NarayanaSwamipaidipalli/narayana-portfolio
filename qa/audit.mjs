import { chromium } from "playwright-core";
import lighthouse from "lighthouse";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Own the browser lifecycle: avoids chrome-launcher's Windows taskkill cleanup.
const label = process.argv[2] ?? "mobile";
if (!/^[a-z0-9-]+$/i.test(label)) throw new Error("Use a simple report label");
const browser = await chromium.launch({
  channel: "chrome", headless: true,
  args: ["--remote-debugging-port=9223"],
});
try {
  const result = await lighthouse(process.env.BASE_URL ?? "http://localhost:4173", {
    port: 9223,
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    output: ["json", "html"],
    logLevel: "error",
  });
  if (!result || result.lhr.runtimeError) throw new Error(JSON.stringify(result?.lhr.runtimeError));
  const dir = resolve(import.meta.dirname, "reports");
  mkdirSync(dir, { recursive: true });
  for (const [index, extension] of ["json", "html"].entries()) {
    writeFileSync(resolve(dir, `${label}.${extension}`), result.report[index]);
  }
  console.log(JSON.stringify({
    scores: Object.fromEntries(Object.entries(result.lhr.categories).map(([key, value]) => [key, Math.round(value.score * 100)])),
    metrics: Object.fromEntries(["first-contentful-paint", "largest-contentful-paint", "total-blocking-time", "cumulative-layout-shift"].map(key => [key, result.lhr.audits[key].displayValue])),
  }, null, 2));
} finally {
  await browser.close();
}
