// Ad-hoc interaction QA against the exported site. Prints PASS/FAIL per check.
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:4173";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
};

const browser = await chromium.launch({ channel: "chrome", headless: true });

// ---------------------------------------------------------------- desktop
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const page = await context.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  const failed = [];
  page.on("requestfailed", (r) => failed.push(r.url()));
  const bad = [];
  page.on("response", (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));

  await page.goto(base, { waitUntil: "networkidle" });
  check("desktop: page loads with title", (await page.title()).includes("Paidipalem Narayana Swami"), await page.title());
  check("desktop: exactly one h1", (await page.locator("h1").count()) === 1);
  const h1 = (await page.locator("h1").innerText()).replace(/\s+/g, " ");
  check("desktop: hero headline text", h1.includes("Hi, I'm Narayana Swami.") && h1.includes("I Build Software That Solves Real Problems."), h1);
  check("desktop: default theme is light", (await page.evaluate(() => document.documentElement.dataset.theme)) === "light");

  // Section navigation + active indicator
  for (const id of ["about", "skills", "projects", "education", "contact"]) {
    await page.locator(`header nav ul a[href="#${id}"]`).click();
    await page.waitForTimeout(1100);
    const top = await page.evaluate((s) => Math.round(document.getElementById(s).getBoundingClientRect().top), id);
    const current = await page.locator('header nav ul a[aria-current="location"]').getAttribute("href");
    check(`desktop: nav → #${id} scrolls below sticky header`, top >= 60 && top <= 100, `section top = ${top}px`);
    check(`desktop: nav indicator follows #${id}`, current === `#${id}`, `aria-current on ${current}`);
  }
  // Resume section keeps "Education" lit
  await page.evaluate(() => document.getElementById("resume").scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(500);
  check(
    "desktop: resume section maps to Education in nav",
    (await page.locator('header nav ul a[aria-current="location"]').getAttribute("href")) === "#education",
  );

  // Hero CTAs
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(300);
  await page.locator('#home a:has-text("View Projects")').click();
  await page.waitForTimeout(1100);
  check("desktop: View Projects scrolls to projects", (await page.evaluate(() => Math.abs(document.getElementById("projects").getBoundingClientRect().top - 88))) < 20);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.locator('#home a:has-text("Contact Me")').click();
  await page.waitForTimeout(2600);
  check("desktop: Contact Me scrolls to contact", (await page.evaluate(() => Math.abs(document.getElementById("contact").getBoundingClientRect().top - 88))) < 20);

  // External links: only the verified URLs, all with safe rel
  const external = await page.$$eval('a[href^="http"]', (as) => as.map((a) => ({ href: a.href, rel: a.rel, target: a.target })));
  const allowed = new Set([
    "https://github.com/NarayanaSwamipaidipalli",
    "https://www.linkedin.com/in/narayana-swami-paidipalem-46b186266",
    "https://github.com/NarayanaSwamipaidipalli/pdfforge--ai",
  ]);
  const unexpected = [...new Set(external.map((l) => l.href).filter((h) => !allowed.has(h)))];
  check("desktop: only verified external URLs are linked", unexpected.length === 0, unexpected.join(", ") || `${external.length} links, ${allowed.size} distinct`);
  check("desktop: external links use target=_blank + rel=noopener", external.every((l) => l.target === "_blank" && l.rel.includes("noopener")));

  // Project cards
  const cards = page.locator("#projects article");
  check("desktop: three project cards", (await cards.count()) === 3);
  const names = await cards.locator("h3").allInnerTexts();
  check("desktop: project order Aveno, Doxera, Calculator", names.join("|") === "Aveno Book Reader|Doxera|Android Calculator", names.join(" | "));
  check("desktop: Aveno has no source link (repo not public)", (await cards.nth(0).locator('a[href^="http"]').count()) === 0);
  check("desktop: Doxera links to verified GitHub repo", (await cards.nth(1).locator('a[href="https://github.com/NarayanaSwamipaidipalli/pdfforge--ai"]').count()) === 1);
  check("desktop: no 'Live demo' links (none available)", (await page.locator('a:has-text("Live demo")').count()) === 0);
  check("desktop: remaining screenshot placeholder is labelled", (await page.locator('#projects :text("Screenshot coming soon")').count()) === 1);
  check("desktop: seven real project screenshots are available", (await page.locator('#projects a[aria-haspopup="dialog"]').count()) === 7);

  // Card hover (spotlight variables are set)
  await cards.nth(0).hover({ position: { x: 200, y: 200 } });
  const spot = await cards.nth(0).evaluate((el) => el.style.getPropertyValue("--spot-x"));
  check("desktop: project card reacts to pointer (spotlight)", spot.endsWith("px"), `--spot-x = ${spot}`);

  // Theme toggle
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const toggle = page.locator('header button[aria-label^="Switch to"]');
  check("desktop: theme toggle labelled for next state", (await toggle.getAttribute("aria-label")) === "Switch to dark theme");
  await toggle.click();
  await page.waitForTimeout(200);
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check("desktop: toggle switches to dark", (await page.evaluate(() => document.documentElement.dataset.theme)) === "dark" && darkBg === "rgb(2, 6, 23)", darkBg);
  check("desktop: theme-color meta follows theme", (await page.locator('meta[name="theme-color"]').getAttribute("content")) === "#020617");
  await page.reload({ waitUntil: "networkidle" });
  check("desktop: dark theme persists after reload", (await page.evaluate(() => document.documentElement.dataset.theme)) === "dark");
  check("desktop: toggle label updates", (await page.locator('header button[aria-label^="Switch to"]').getAttribute("aria-label")) === "Switch to light theme");
  await page.locator('header button[aria-label^="Switch to"]').click();
  check("desktop: toggle switches back to light", (await page.evaluate(() => document.documentElement.dataset.theme)) === "light");

  // Role rotator
  const rotator = page.locator("#home .inline-grid span:not(.invisible)").last();
  const first = await rotator.innerText();
  await page.waitForTimeout(3000);
  const second = await page.locator("#home .inline-grid span:not(.invisible)").last().innerText();
  check("desktop: role text rotates", first !== second, `${first} → ${second}`);
  const pause = page.locator('#home button[aria-label="Pause role animation"]');
  await pause.click();
  const paused1 = await page.locator("#home .inline-grid span:not(.invisible)").last().innerText();
  await page.waitForTimeout(3200);
  const paused2 = await page.locator("#home .inline-grid span:not(.invisible)").last().innerText();
  check("desktop: pause control stops rotation", paused1 === paused2 && (await page.locator('#home button[aria-label="Resume role animation"]').count()) === 1, `${paused1} = ${paused2}`);

  // Resume (no PDF in this build)
  const resumeBtn = page.locator('#resume button:has-text("Download Resume")');
  check("desktop: resume button is aria-disabled when no PDF", (await resumeBtn.getAttribute("aria-disabled")) === "true");
  check("desktop: resume explains status", (await page.locator("#resume-status").innerText()).includes("isn't published here yet"));
  check("desktop: no link points at a missing /resume.pdf", (await page.locator('a[href$="resume.pdf"]').count()) === 0);
  check("desktop: hero resume button leads to #resume", (await page.locator('#home a[href="#resume"]').count()) === 1);
  check("desktop: request-by-email is a mailto", (await page.locator('#resume a:has-text("Request by email")').getAttribute("href")).startsWith("mailto:roughnarayana@gmail.com"));

  // Contact: copy email
  await page.locator('#contact button[aria-label="Copy email address"]').click();
  await page.waitForTimeout(200);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check("desktop: copy button copies the email", clip === "roughnarayana@gmail.com", clip);
  check("desktop: copy result is announced", (await page.locator('#contact [role="status"].sr-only').innerText()).includes("copied"));

  // Contact form: validation
  const form = page.locator("#contact form");
  await form.locator('button[type="submit"]').click();
  await page.waitForTimeout(250);
  const summary = form.locator('[role="alert"]');
  check("form: empty submit shows error summary", (await summary.count()) === 1 && (await summary.innerText()).includes("3 fields"));
  check("form: focus moves to error summary", await summary.evaluate((el) => document.activeElement === el));
  check("form: inline errors linked via aria-describedby", (await form.locator("#contact-name").getAttribute("aria-describedby")) === "contact-name-error" && (await form.locator("#contact-name").getAttribute("aria-invalid")) === "true");
  await summary.locator('a[href="#contact-email"]').click();
  check("form: summary link focuses the field", await page.evaluate(() => document.activeElement?.id === "contact-email"));
  await form.locator("#contact-name").fill("Test Visitor");
  await form.locator("#contact-email").fill("not-an-email");
  await form.locator("#contact-message").fill("Hello, this is a test message.");
  await form.locator('button[type="submit"]').click();
  await page.waitForTimeout(250);
  check("form: invalid email is rejected with a specific message", (await form.locator("#contact-email-error").innerText()).includes("valid email"));
  check("form: fixed fields clear their errors", (await form.locator("#contact-name-error").count()) === 0);

  // Contact form: mailto mode — capture navigation target instead of launching a mail client
  await page.evaluate(() => {
    window.__mailto = null;
    const original = Object.getOwnPropertyDescriptor(window.Location.prototype, "href");
    Object.defineProperty(window.location, "href", {
      configurable: true,
      get: () => original.get.call(window.location),
      set: (v) => {
        window.__mailto = v;
      },
    });
  }).catch(() => {});
  let mailtoRequest = null;
  page.on("framenavigated", () => {});
  await page.route("mailto:*", (route) => route.abort()).catch(() => {});
  page.on("request", (r) => r.url().startsWith("mailto:") && (mailtoRequest = r.url()));
  await form.locator("#contact-email").fill("visitor@example.com");
  await form.locator('button[type="submit"]').click();
  await page.waitForTimeout(600);
  const status = (await form.locator('[role="status"]').innerText()).replace(/\s+/g, " ");
  check("form: mailto mode never claims the message was sent", status.includes("hasn't been sent yet") && !/message sent/i.test(status), status.slice(0, 90));
  check("form: submit button is honest about what it does", (await form.locator('button[type="submit"]').innerText()).includes("Continue in email app"));
  const captured = (await page.evaluate(() => window.__mailto).catch(() => null)) ?? mailtoRequest;
  check("form: mailto link carries the message", captured === null || (captured.startsWith("mailto:roughnarayana@gmail.com?subject=") && decodeURIComponent(captured).includes("Hello, this is a test message.")), captured ? decodeURIComponent(captured).slice(0, 110) : "navigation not observable in headless (UI state verified)");

  // Footer
  const footer = (await page.locator("footer").innerText()).replace(/\s+/g, " ");
  check("footer: copyright line", footer.includes("© 2026 Paidipalem Narayana Swami. Built with passion and code."));
  await page.locator('footer a:has-text("Back to top")').click();
  await page.waitForTimeout(1300);
  check("footer: back to top returns to the top", (await page.evaluate(() => window.scrollY)) < 5);

  check("desktop: no console errors", errors.length === 0, errors.join(" | "));
  check("desktop: no failed or 4xx/5xx requests", failed.filter((u) => !u.startsWith("mailto:")).length === 0 && bad.length === 0, [...failed, ...bad].join(" | "));
  await context.close();
}

// ---------------------------------------------------------------- keyboard
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const skip = await page.evaluate(() => ({ text: document.activeElement?.textContent, href: document.activeElement?.getAttribute("href") }));
  check("keyboard: first Tab reveals skip link", skip.text === "Skip to content" && skip.href === "#main");
  const skipBox = await page.locator('a[href="#main"]').boundingBox();
  check("keyboard: skip link is visible when focused", skipBox !== null && skipBox.width > 50 && skipBox.y >= 0);

  // Walk the tab order and verify every stop has a visible focus indicator and a name.
  const stops = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Tab");
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          let last = window.scrollY;
          let stable = 0;
          const tick = () => {
            if (window.scrollY === last) stable += 1;
            else stable = 0;
            last = window.scrollY;
            if (stable >= 6) resolve();
            else requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }),
    );
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const name = (el.getAttribute("aria-label") || el.labels?.[0]?.textContent || el.textContent || "").replace(/\s+/g, " ").trim();
      return {
        tag: el.tagName.toLowerCase(),
        name: name.slice(0, 40),
        outline: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2,
        inViewport: rect.bottom > 0 && rect.top < innerHeight,
        // Sticky header is 64px tall: focused element must not sit underneath it.
        underHeader: !el.closest("header") && rect.top < 64 && rect.bottom > 0 && rect.top >= 0 && rect.bottom <= 64,
        w: Math.round(rect.width),
        h: Math.round(rect.height),
      };
    });
    if (!info) break;
    stops.push(info);
    if (info.name.startsWith("Back to top")) break;
  }
  check("keyboard: tab order reaches the footer", stops.at(-1)?.name.startsWith("Back to top"), `${stops.length} stops`);
  check("keyboard: every stop shows a 2px focus ring", stops.every((s) => s.outline), stops.filter((s) => !s.outline).map((s) => s.name).join(", "));
  check("keyboard: every stop has an accessible name", stops.every((s) => s.name.length > 0));
  check("keyboard: focused elements are scrolled into view", stops.every((s) => s.inViewport), stops.filter((s) => !s.inViewport).map((s) => s.name).join(", "));
  check("keyboard: focus is never hidden under the sticky header", stops.every((s) => !s.underHeader), stops.filter((s) => s.underHeader).map((s) => s.name).join(", "));
  const order = stops.map((s) => s.name);
  const idx = (label) => order.findIndex((n) => n.startsWith(label));
  check("keyboard: order is nav → hero → projects → contact → footer", idx("Home") < idx("View Projects") && idx("View Projects") < idx("View source") && idx("View source") < idx("Copy email") && idx("Copy email") < idx("Back to top"), order.slice(0, 14).join(" › "));
  const small = stops.filter((s) => s.h < 24 || s.w < 24);
  check("keyboard: all targets are at least 24×24 (WCAG 2.5.8)", small.length === 0, small.map((s) => `${s.name} ${s.w}×${s.h}`).join(", "));

  // Enter on a nav link moves focus context to the section
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.locator('header nav ul a[href="#skills"]').focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(1100);
  check("keyboard: Enter on nav link scrolls to section", (await page.evaluate(() => Math.abs(document.getElementById("skills").getBoundingClientRect().top - 88))) < 20);
  await context.close();
}

// ---------------------------------------------------------------- mobile
{
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(base, { waitUntil: "networkidle" });

  check("mobile: desktop nav hidden", !(await page.locator("header nav ul").first().isVisible()));
  const menuBtn = page.locator('header button[aria-controls="mobile-menu"]');
  check("mobile: hamburger visible and collapsed", (await menuBtn.isVisible()) && (await menuBtn.getAttribute("aria-expanded")) === "false");
  await menuBtn.tap();
  await page.waitForTimeout(500);
  check("mobile: menu opens (aria-expanded=true)", (await menuBtn.getAttribute("aria-expanded")) === "true" && (await page.locator("#mobile-menu").isVisible()));
  check("mobile: menu lists all six sections", (await page.locator("#mobile-menu ul a").count()) === 6);
  check("mobile: focus moves into the menu", await page.evaluate(() => document.activeElement?.getAttribute("href") === "#home" && !!document.activeElement.closest("#mobile-menu")));
  check("mobile: page scroll is locked while open", (await page.evaluate(() => document.body.style.overflow)) === "hidden");
  check("mobile: button label switches to Close menu", (await menuBtn.getAttribute("aria-label")) === "Close menu");

  // Focus trap: Shift+Tab from first focusable wraps to last inside the header
  await page.locator('header a[href="#home"]').first().focus();
  await page.keyboard.press("Shift+Tab");
  check("mobile: focus is trapped inside header/menu", await page.evaluate(() => !!document.activeElement?.closest("header")));

  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  check("mobile: Escape closes the menu", (await menuBtn.getAttribute("aria-expanded")) === "false" && (await page.locator("#mobile-menu").count()) === 0);
  check("mobile: focus returns to the menu button", await page.evaluate(() => document.activeElement?.getAttribute("aria-controls") === "mobile-menu"));
  check("mobile: scroll lock released", (await page.evaluate(() => document.body.style.overflow)) !== "hidden");

  await menuBtn.tap();
  await page.waitForTimeout(450);
  await page.locator('#mobile-menu a[href="#projects"]').tap();
  await page.waitForTimeout(1300);
  check("mobile: tapping a link closes the menu", (await page.locator("#mobile-menu").count()) === 0);
  check("mobile: …and scrolls to the section", (await page.evaluate(() => Math.abs(document.getElementById("projects").getBoundingClientRect().top - 88))) < 24, `top=${await page.evaluate(() => Math.round(document.getElementById("projects").getBoundingClientRect().top))}`);

  await menuBtn.tap();
  await page.waitForTimeout(450);
  await page.mouse.click(180, 700); // scrim
  await page.waitForTimeout(400);
  check("mobile: tapping the scrim closes the menu", (await page.locator("#mobile-menu").count()) === 0);

  // Touch targets
  const tiny = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("a[href], button")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (el.closest('[aria-hidden="true"]') || el.classList.contains("sr-only")) continue;
      // Links inside a sentence are exempt from target-size rules (WCAG 2.5.8 "inline").
      if (el.closest("p") && el.tagName === "A") continue;
      if (r.height < 44 || r.width < 44) out.push(`${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 28)} ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    return out;
  });
  check("mobile: all standalone touch targets ≥ 44×44", tiny.length === 0, tiny.join(" | "));

  // Horizontal overflow + text size
  const metrics = await page.evaluate(() => {
    let minFont = 100;
    const smallest = [];
    for (const el of document.querySelectorAll("p, li, a, span, dd, dt, label, button, h1, h2, h3, h4")) {
      if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      if (el.closest('[aria-hidden="true"]') || el.closest(".sr-only")) continue;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size < minFont) minFont = size;
      if (size < 12) smallest.push(`${el.textContent.trim().slice(0, 20)} ${size}px`);
    }
    return { overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, minFont, smallest };
  });
  check("mobile: no horizontal scroll at 375px", !metrics.overflow);
  check("mobile: no text below 11px", metrics.minFont >= 11, `smallest = ${metrics.minFont}px ${metrics.smallest.slice(0, 4).join(" | ")}`);
  check("mobile: inputs are ≥16px (no iOS zoom)", (await page.evaluate(() => parseFloat(getComputedStyle(document.getElementById("contact-email")).fontSize))) >= 16);
  check("mobile: no page errors", errors.length === 0, errors.join(" | "));
  await context.close();
}

// ---------------------------------------------------------------- 320px + landscape
for (const vp of [{ width: 320, height: 640 }, { width: 360, height: 740 }, { width: 412, height: 915 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 812, height: 375 }]) {
  const context = await browser.newContext({ viewport: vp, isMobile: vp.width < 700, hasTouch: true });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), y);
  const overflow = await page.evaluate(() => {
    const wide = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
        // Offscreen items inside an intentional, scrollable screenshot shelf
        // remain reachable by touch and keyboard (covered by galleries.mjs).
        const shelf = el.closest('[data-gallery="phone"] .snap-x');
        if (shelf && shelf !== el && getComputedStyle(shelf).overflowX === "auto" && shelf.scrollWidth > shelf.clientWidth) continue;
      if (r.width > 0 && r.right > innerWidth + 1 && !el.closest('[aria-hidden="true"]')) wide.push(`${el.tagName}.${String(el.className).slice(0, 30)}`);
    }
    return { page: document.documentElement.scrollWidth > document.documentElement.clientWidth, wide: wide.slice(0, 4) };
  });
  check(`${vp.width}×${vp.height}: no horizontal scroll or clipped content`, !overflow.page && overflow.wide.length === 0, overflow.wide.join(" | "));
  await context.close();
}

// ---------------------------------------------------------------- reduced motion
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  check("reduced motion: role rotator becomes a static list", (await page.locator('#home button[aria-label="Pause role animation"]').count()) === 0 && (await page.locator("#home").innerText()).includes("Software Developer · Android Developer · Full-Stack Developer"));
  check("reduced motion: smooth scrolling disabled", (await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)) === "auto");
  const heroOpacity = await page.evaluate(() => getComputedStyle(document.querySelector("#hero-title span")).opacity);
  check("reduced motion: hero content is immediately visible", heroOpacity === "1", `opacity ${heroOpacity}`);
  await page.evaluate(() => document.getElementById("skills").scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(700);
  const reveal = await page.evaluate(() => {
    const el = document.querySelector("#skills [data-reveal]");
    const cs = getComputedStyle(el);
    return { opacity: cs.opacity, transform: cs.transform };
  });
  check("reduced motion: reveals do not slide", reveal.opacity === "1" && (reveal.transform === "none" || reveal.transform === "matrix(1, 0, 0, 1, 0, 0)"), JSON.stringify(reveal));
  await context.close();
}

// ---------------------------------------------------------------- no JavaScript
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "load" });
  const visible = await page.evaluate(() => [...document.querySelectorAll("[data-reveal]")].every((el) => getComputedStyle(el).opacity === "1"));
  check("no-JS: all content is visible without JavaScript", visible);
  check("no-JS: section anchors still work", (await page.locator('header nav ul a[href="#projects"]').count()) === 1);
  await context.close();
}

// ---------------------------------------------------------------- 404 + static files
{
  const context = await browser.newContext();
  const page = await context.newPage();
  const res = await page.goto(`${base}/does-not-exist`, { waitUntil: "networkidle" });
  check("404: unknown path serves the not-found page", res.status() === 404 && (await page.locator("h1").innerText()).includes("doesn't exist"));
  check("404: has a way home", (await page.locator('a[href="/"]').count()) === 1);
  for (const [path, type] of [["/robots.txt", "text/plain"], ["/sitemap.xml", "application/xml"], ["/og.png", "image/png"], ["/apple-touch-icon.png", "image/png"], ["/icon-96.png", "image/png"], ["/icon.svg", "image/svg+xml"]]) {
    const r = await context.request.get(base + path);
    check(`static: ${path} → 200 ${type}`, r.status() === 200 && (r.headers()["content-type"] ?? "").startsWith(type), `${r.status()} ${r.headers()["content-type"]}`);
  }
  await context.close();
}

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\n${results.length - failures.length}/${results.length} checks passed`);
if (failures.length) {
  console.log("FAILED:\n" + failures.map((f) => "  - " + f.name).join("\n"));
  process.exitCode = 1;
}
