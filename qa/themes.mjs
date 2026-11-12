import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const base = process.env.BASE_URL ?? "http://localhost:4173";
const output = fileURLToPath(new URL("./reports/themes", import.meta.url));
mkdirSync(output, { recursive: true });
const results = [];
function check(label, ok) {
  results.push({ label, passed: Boolean(ok) });
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  assert.ok(ok, label);
}
async function snapshot(page) {
  return page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    background: getComputedStyle(document.body).backgroundColor,
    scheme: getComputedStyle(document.documentElement).colorScheme,
    themeColor: document.querySelector('meta[name="theme-color"]')?.content,
    metaScheme: document.querySelector('meta[name="color-scheme"]')?.content,
  }));
}
async function expectTheme(page, theme, label) {
  const state = await snapshot(page);
  const light = theme === "light";
  check(label, state.theme === theme && state.scheme === theme && state.metaScheme === theme &&
    state.background === (light ? "rgb(255, 255, 255)" : "rgb(2, 6, 23)") &&
    state.themeColor === (light ? "#ffffff" : "#020617"));
}
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [375, 1440]) {
    for (const deviceTheme of ["dark", "light"]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: deviceTheme, reducedMotion: "reduce" });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(String(error)));
      page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
      await page.goto(base, { waitUntil: "networkidle" });
      const label = `${width}px, device ${deviceTheme}`;
      await expectTheme(page, "light", `${label}: first visit is light`);
      check(`${label}: no preference written until user chooses`, await page.evaluate(() => localStorage.getItem("theme")) === null);
      await page.getByRole("button", { name: "Switch to dark theme" }).click();
      await expectTheme(page, "dark", `${label}: toggle selects dark`);
      check(`${label}: dark choice persisted`, await page.evaluate(() => localStorage.getItem("theme")) === "dark");
      await page.reload({ waitUntil: "networkidle" });
      await expectTheme(page, "dark", `${label}: refresh retains dark`);
      // A new browser context with persisted storage simulates closing/reopening.
      const storageState = await context.storageState();
      const reopened = await browser.newContext({ storageState, viewport: { width, height: 900 }, colorScheme: "light", reducedMotion: "reduce" });
      const returning = await reopened.newPage();
      returning.on("pageerror", (error) => errors.push(String(error)));
      returning.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
      await returning.goto(base, { waitUntil: "networkidle" });
      await expectTheme(returning, "dark", `${label}: reopen retains dark against light device preference`);
      await returning.screenshot({ path: `${output}/${width}-dark-${deviceTheme}.png` });
      await returning.getByRole("button", { name: "Switch to light theme" }).click();
      await expectTheme(returning, "light", `${label}: toggle selects light`);
      await returning.reload({ waitUntil: "networkidle" });
      await returning.emulateMedia({ colorScheme: "dark" });
      await expectTheme(returning, "light", `${label}: saved light overrides dark device preference`);
      check(`${label}: light choice persisted`, await returning.evaluate(() => localStorage.getItem("theme")) === "light");
      await returning.screenshot({ path: `${output}/${width}-light-${deviceTheme}.png` });
      check(`${label}: no console/hydration errors`, errors.length === 0);
      check(`${label}: no page overflow`, await returning.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await reopened.close();
      await context.close();
    }
  }

  // Hold the framework chunks: the correct theme must already be painted
  // by the inline script, without waiting for React to hydrate.
  for (const saved of [null, "dark", "light", "invalid"]) {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 }, colorScheme: "dark", reducedMotion: "reduce" });
    if (saved !== null) await context.addInitScript((theme) => localStorage.setItem("theme", theme), saved);
    const page = await context.newPage();
    let release;
    const gate = new Promise((resolve) => { release = resolve; });
    await page.route("**/_next/static/**/*.js", async (route) => { await gate; await route.continue(); });
    await page.goto(base, { waitUntil: "commit" });
    try {
      await page.waitForFunction(() => document.body && getComputedStyle(document.body).backgroundColor !== "rgba(0, 0, 0, 0)");
      const theme = saved === "dark" ? "dark" : "light";
      await expectTheme(page, theme, `pre-hydration, saved ${saved}: correct background and browser colors`);
      await page.screenshot({ path: `${output}/before-hydration-${saved}.png` });
    } finally {
      release();
    }
    await page.waitForLoadState("networkidle");
    await expectTheme(page, saved === "dark" ? "dark" : "light", `after hydration, saved ${saved}: theme remains stable`);
    await context.close();
  }

  // Storage-denied and JavaScript-disabled visitors also get the light default.
  const restricted = await browser.newContext({ colorScheme: "dark" });
  await restricted.addInitScript(() => {
    Object.defineProperty(Storage.prototype, "getItem", { value: () => { throw new Error("Storage unavailable"); } });
    Object.defineProperty(Storage.prototype, "setItem", { value: () => { throw new Error("Storage unavailable"); } });
  });
  const page = await restricted.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await expectTheme(page, "light", "blocked storage: defaults to light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expectTheme(page, "dark", "blocked storage: toggle still works for current visit");
  await restricted.close();
  const noJs = await browser.newContext({ javaScriptEnabled: false, colorScheme: "dark" });
  const fallback = await noJs.newPage();
  await fallback.goto(base);
  await expectTheme(fallback, "light", "no JavaScript: server markup and CSS default to light");
  await noJs.close();
} finally {
  await browser.close();
  writeFileSync(`${output}/checks.json`, JSON.stringify(results, null, 2));
}
console.log(`${results.length}/${results.length} theme checks passed`);
