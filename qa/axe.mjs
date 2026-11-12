// Ad-hoc accessibility audit with axe-core (WCAG 2.2 A/AA + best practices), both themes.
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.env.BASE_URL ?? "http://localhost:4173";

const browser = await chromium.launch({ channel: "chrome", headless: true });
let total = 0;
for (const theme of ["dark", "light"]) {
  for (const vp of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const context = await browser.newContext({ viewport: vp, isMobile: vp.width < 600, hasTouch: vp.width < 600, reducedMotion: "reduce" });
    await context.addInitScript((t) => {
      try {
        localStorage.setItem("theme", t);
      } catch {}
    }, theme);
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "networkidle" });
    // Reveal everything so contrast is measured on fully opaque content.
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 400) {
      await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(600);

    const states = [["default", async () => {}]];
    if (vp.width < 600) {
      states.push(["menu open", async () => {
        await page.locator('header button[aria-controls="mobile-menu"]').tap();
        await page.waitForTimeout(500);
      }]);
    } else {
      states.push(["form errors", async () => {
        await page.locator('#contact form button[type="submit"]').click();
        await page.waitForTimeout(400);
      }]);
    }
    for (const [label, prepare] of states) {
      await prepare();
      await page.evaluate(axeSource);
      const result = await page.evaluate(async () =>
        await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
        }),
      );
      const incomplete = result.incomplete.filter((i) => i.id === "color-contrast");
      console.log(`\n[${theme} ${vp.width}px · ${label}] violations: ${result.violations.length}  passes: ${result.passes.length}  contrast-needs-review: ${incomplete.reduce((n, i) => n + i.nodes.length, 0)}`);
      for (const v of result.violations) {
        total += v.nodes.length;
        console.log(`  ✗ ${v.id} (${v.impact}) — ${v.help}`);
        for (const node of v.nodes.slice(0, 6)) {
          console.log(`      ${node.target.join(" ")}  ${(node.failureSummary || "").split("\n").slice(1, 2).join(" ").trim().slice(0, 170)}`);
        }
      }
      for (const i of incomplete) {
        for (const node of i.nodes.slice(0, 5)) console.log(`  ? review: ${node.target.join(" ").slice(0, 90)}  ${(node.any?.[0]?.message || "").slice(0, 110)}`);
      }
    }
    await context.close();
  }
}
await browser.close();
console.log(`\nTOTAL violating nodes: ${total}`);
process.exitCode = total ? 1 : 0;
