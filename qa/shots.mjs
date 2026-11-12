// Ad-hoc visual QA: full-page and viewport screenshots at several sizes/themes.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const base = process.env.BASE_URL ?? "http://localhost:4173";
const outDir = process.argv[2] ?? "shots";
mkdirSync(outDir, { recursive: true });

const targets = [
  { name: "desktop-dark", width: 1440, height: 900, theme: "dark" },
  { name: "mobile-dark", width: 375, height: 812, theme: "dark", mobile: true },
  { name: "tablet-dark", width: 768, height: 1024, theme: "dark" },
  { name: "desktop-light", width: 1440, height: 900, theme: "light" },
  { name: "mobile-light", width: 375, height: 812, theme: "light", mobile: true },
];
const only = process.argv[3]?.split(",");

const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const t of targets) {
  if (only && !only.includes(t.name)) continue;
  const context = await browser.newContext({
    viewport: { width: t.width, height: t.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(t.mobile),
    hasTouch: Boolean(t.mobile),
    reducedMotion: "no-preference",
  });
  await context.addInitScript((theme) => {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, t.theme);
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${outDir}/${t.name}-fold.png` });

  // Scroll through the page so whileInView reveals fire, then capture sections.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += Math.round(t.height * 0.6)) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(140);
  }
  await page.waitForTimeout(700);
  for (const id of ["about", "skills", "projects", "education", "resume", "contact"]) {
    await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId);
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "instant" });
    }, id);
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${outDir}/${t.name}-${id}.png` });
  }
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  console.log(t.name, "pageHeight", height, "overflowX", overflow.scrollWidth > overflow.clientWidth, JSON.stringify(overflow), "errors:", errors.length ? errors : "none");
  await context.close();
}
await browser.close();
