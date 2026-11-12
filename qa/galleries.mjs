import { chromium } from "playwright-core";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const axe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.env.BASE_URL ?? "http://localhost:4173";
const output = fileURLToPath(new URL("./reports/galleries", import.meta.url));
mkdirSync(output, { recursive: true });
const checks = [];
function check(label, value) {
  checks.push({ label, passed: Boolean(value) });
  console.log(`${value ? "PASS" : "FAIL"} ${label}`);
  assert.ok(value, label);
}
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const [width, height] of [[320, 740], [375, 812], [768, 1024], [812, 375], [1440, 900]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    page.on("response", (response) => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.goto(base, { waitUntil: "networkidle" });
    check(`${width}: two real portraits`, await page.locator('img[alt^="Portrait of"]').count() === 2);
    check(`${width}: seven screenshot links`, await page.locator('a[aria-haspopup="dialog"]').count() === 7);
    await page.screenshot({ path: `${output}/${width}-hero.png` });

    for (const frame of ["phone", "browser"]) {
      const gallery = page.locator(`[data-gallery="${frame}"]`);
      await gallery.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      // Lazy images should be decoded by the time they are viewed.
      await gallery.locator("img").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
      const images = await gallery.locator("img").evaluateAll((images) => images.map((image) => ({
        src: image.currentSrc, loaded: image.complete && image.naturalWidth > 0,
        alt: image.alt, loading: image.loading,
      })));
      check(`${width} ${frame}: optimized images load with alt text`, images.every((i) => i.loaded && i.src.includes("/optimized/") && i.alt));
      check(`${width} ${frame}: gallery is lazy loaded`, images.every((i) => i.loading === "lazy"));
      check(`${width} ${frame}: no page overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await gallery.screenshot({ path: `${output}/${width}-${frame}.png` });
      const opener = gallery.locator('a[aria-haspopup="dialog"]').first();
      await opener.focus();
      await page.keyboard.press("Enter");
      const dialog = page.getByRole("dialog");
      await dialog.waitFor({ state: "visible" });
      check(`${width} ${frame}: close button receives focus`, await page.getByRole("button", { name: "Close screenshot preview" }).evaluate((el) => el === document.activeElement));
      check(`${width} ${frame}: page scrolling is locked`, await page.evaluate(() => document.body.style.overflow === "hidden"));
      const bounds = await dialog.boundingBox();
      check(`${width} ${frame}: preview fills viewport`, Math.abs(bounds.width - width) < 2 && Math.abs(bounds.height - height) < 2);
      const count = frame === "phone" ? 3 : 4;
      await page.keyboard.press("ArrowLeft");
      check(`${width} ${frame}: previous wraps to last`, (await dialog.locator('[role="status"]').innerText()).includes(`${count} / ${count}`));
      await page.keyboard.press("ArrowRight");
      check(`${width} ${frame}: next wraps to first`, (await dialog.locator('[role="status"]').innerText()).includes(`1 / ${count}`));
      await page.getByRole("button", { name: "Next screenshot", exact: true }).click();
      check(`${width} ${frame}: next button works`, (await dialog.locator('[role="status"]').innerText()).includes(`2 / ${count}`));
      await page.getByRole("button", { name: "Previous screenshot", exact: true }).click();
      await dialog.locator("img").evaluate((image) => image.decode());
      const imageFits = await dialog.locator("img").evaluate((image) => {
        const rect = image.getBoundingClientRect();
        return rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight;
      });
      check(`${width} ${frame}: full image fits viewport`, imageFits);
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press("Tab");
        check(`${width} ${frame}: focus remains in modal ${i + 1}`, await dialog.evaluate((el) => el.contains(document.activeElement)));
      }
      if (width === 375 || width === 1440) {
        await page.screenshot({ path: `${output}/${width}-${frame}-preview.png` });
        await page.addScriptTag({ content: axe });
        const result = await page.evaluate(() => window.axe.run(document.querySelector("dialog"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } }));
        writeFileSync(`${output}/${width}-${frame}-axe.json`, JSON.stringify(result, null, 2));
        check(`${width} ${frame}: preview axe has no violations`, result.violations.length === 0);
      }
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
      check(`${width} ${frame}: focus returns to screenshot`, await opener.evaluate((el) => el === document.activeElement));
      check(`${width} ${frame}: page scrolling is restored`, await page.evaluate(() => document.body.style.overflow !== "hidden"));
      // Every screenshot should open the corresponding preview, including last thumbnails.
      for (let i = 0; i < count; i++) {
        await gallery.locator('a[aria-haspopup="dialog"]').nth(i).click();
        await page.getByRole("dialog").waitFor({ state: "visible" });
        check(`${width} ${frame}: screenshot ${i + 1} opens directly`, (await page.getByRole("dialog").locator('[role="status"]').innerText()).includes(`${i + 1} / ${count}`));
        await page.getByRole("button", { name: "Close screenshot preview" }).click();
        await page.getByRole("dialog").waitFor({ state: "detached" });
      }
    }
    check(`${width}: no runtime or HTTP errors`, errors.length === 0);
    if (width === 375) {
      await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
      check("200% text: page does not overflow", await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await context.close();
  }
  for (const width of [375, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await context.addInitScript(() => localStorage.setItem("theme", "light"));
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "networkidle" });
    for (const frame of ["phone", "browser"]) {
      await page.locator(`[data-gallery="${frame}"] a`).first().click();
      const dialog = page.getByRole("dialog");
      await dialog.waitFor({ state: "visible" });
      await page.addScriptTag({ content: axe });
      const result = await page.evaluate(() => window.axe.run(document.querySelector("dialog"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } }));
      check(`light ${width} ${frame}: preview axe has no violations`, result.violations.length === 0);
      await page.screenshot({ path: `${output}/light-${width}-${frame}-preview.png` });
      await page.keyboard.press("Shift+Tab");
      check(`light ${width} ${frame}: reverse focus wraps inside modal`, await page.getByRole("button", { name: "Next screenshot", exact: true }).evaluate((el) => el === document.activeElement));
      await dialog.click({ position: { x: 2, y: 2 } });
      await dialog.waitFor({ state: "detached" });
      check(`light ${width} ${frame}: backdrop dismisses preview`, await page.getByRole("dialog").count() === 0);
    }
    await context.close();
  }
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(base);
  const link = page.locator('a[aria-haspopup="dialog"]').first();
  const href = await link.getAttribute("href");
  const response = await context.request.get(base + href);
  check("no JavaScript: screenshot link points to accessible sanitized WebP", response.status() === 200 && response.headers()["content-type"].startsWith("image/webp"));
  await context.close();
} finally {
  await browser.close();
  writeFileSync(`${output}/checks.json`, JSON.stringify(checks, null, 2));
}
console.log(`${checks.length}/${checks.length} gallery checks passed`);
