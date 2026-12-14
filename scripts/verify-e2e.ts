import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import os from "node:os";
import { join } from "node:path";
import { chromium, type Browser, type Page } from "playwright";
import { withNextServer } from "./server-harness";

const AUDIT_ROUTES = [
  "/",
  "/projects",
  "/projects/aegis",
  "/experience",
  "/about",
  "/resume",
  "/contact",
];

const STATIC_ENDPOINTS = [
  "/projects/enterprise-triage-agent",
  "/sitemap.xml",
  "/robots.txt",
  "/opengraph-image",
  "/projects/aegis/opengraph-image",
  "/Pranav_Pradhan_Resume.pdf",
];

function slugifyRoute(route: string): string {
  if (route === "/") return "overview";
  return route.replace(/^\//, "").replaceAll("/", "-");
}

function attachRuntimeGuards(page: Page, contextLabel: string) {
  const errors: string[] = [];
  page.on("pageerror", (err) => {
    errors.push(`[${contextLabel}] pageerror: ${err.message}`);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      if (
        text.includes("Hydration") ||
        text.includes("hydration") ||
        text.includes("did not match")
      ) {
        errors.push(`[${contextLabel}] console error: ${text}`);
      }
    }
  });
  return errors;
}

async function runAxeAudit(
  browser: Browser,
  baseUrl: string,
  screenshotDir: string
): Promise<void> {
  const themes: ("dark" | "light")[] = ["dark", "light"];
  const viewports = [
    { name: "desktop", width: 1280, height: 800 },
    { name: "mobile", width: 390, height: 844 },
  ];

  for (const theme of themes) {
    for (const vp of viewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });

      await context.addInitScript((chosenTheme: string) => {
        window.localStorage.setItem("theme", chosenTheme);
      }, theme);

      const page = await context.newPage();
      const runtimeErrors = attachRuntimeGuards(page, `${theme}-${vp.name}`);

      for (const route of AUDIT_ROUTES) {
        const res = await page.goto(`${baseUrl}${route}`, { waitUntil: "load" });
        assert(res && res.status() === 200, `Expected HTTP 200 on ${route}, got ${res?.status()}`);

        await page
          .locator("[data-splash-overlay]")
          .waitFor({ state: "detached", timeout: 5000 })
          .catch(() => undefined);
        await page.waitForFunction(() => document.fonts.status === "loaded");
        await page.waitForTimeout(300);

        const axeResults = await new AxeBuilder({ page }).analyze();
        if (axeResults.violations.length > 0) {
          const formatted = axeResults.violations
            .map(
              (v) =>
                `${v.id} (${v.impact ?? "unknown"}): ${v.help} -> ${v.nodes
                  .slice(0, 3)
                  .map((n) => n.target.join(" "))
                  .join(", ")}`
            )
            .join("\n  ");
          throw new Error(`Axe violations on ${route} [${theme}/${vp.name}]:\n  ${formatted}`);
        }

        if (vp.name === "desktop" || theme === "dark") {
          const filename = `${slugifyRoute(route)}__${theme}__${vp.name}.png`;
          await page.screenshot({
            path: join(screenshotDir, filename),
            fullPage: false,
          });
        }
      }

      assert.equal(
        runtimeErrors.length,
        0,
        `Runtime errors in ${theme}/${vp.name}:\n${runtimeErrors.join("\n")}`
      );
      await context.close();
    }
  }
}

async function verifySecurityAndStaticEndpoints(baseUrl: string): Promise<void> {
  const rootRes = await fetch(`${baseUrl}/`);
  assert.equal(rootRes.status, 200, "Root route should return 200");
  assert.equal(rootRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(rootRes.headers.get("x-frame-options"), "DENY");
  assert.equal(rootRes.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(
    rootRes.headers.get("permissions-policy"),
    "camera=(), microphone=(), geolocation=()"
  );

  for (const path of STATIC_ENDPOINTS) {
    const res = await fetch(`${baseUrl}${path}`);
    assert.equal(res.status, 200, `Expected 200 on ${path}, got ${res.status}`);
  }

  const missingRes = await fetch(`${baseUrl}/route-that-does-not-exist`);
  assert.equal(missingRes.status, 404, `Expected 404 on unknown route, got ${missingRes.status}`);
}

async function verifyInteractiveFlows(
  browser: Browser,
  baseUrl: string,
  screenshotDir: string
): Promise<void> {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const runtimeErrors = attachRuntimeGuards(page, "flows");

  const waitSplashGone = async () => {
    await page
      .locator("[data-splash-overlay]")
      .waitFor({ state: "detached", timeout: 5000 })
      .catch(() => undefined);
  };

  // 0. Splash screen renders unique witty text on load, skips cleanly, and varies across reloads
  await page.goto(`${baseUrl}/`, { waitUntil: "load" });
  const splash = page.locator("[data-splash-overlay]");
  await splash.waitFor({ state: "visible" });
  await page.waitForTimeout(350);
  const splashText1 = ((await page.locator("[data-splash-line]").textContent()) ?? "").trim();
  assert(splashText1.length > 10, "Splash screen should display a witty loading line");
  await page.screenshot({ path: join(screenshotDir, "splash__dark__desktop.png") });
  await page.getByRole("button", { name: "Skip", exact: true }).click();
  await waitSplashGone();

  await page.reload({ waitUntil: "load" });
  await splash.waitFor({ state: "visible" });
  await page.waitForTimeout(350);
  const splashText2 = ((await page.locator("[data-splash-line]").textContent()) ?? "").trim();
  assert.notEqual(splashText2, splashText1, "Splash text should not repeat consecutively");
  await page.getByRole("button", { name: "Skip", exact: true }).click();
  await waitSplashGone();

  // 1. TopNav theme toggle + cleaner footer check
  const initialTheme = await page.getAttribute("html", "data-theme");
  const themeBtn = page
    .locator("header")
    .getByRole("button", { name: "Toggle light or dark theme" });
  await themeBtn.click();
  const nextTheme = await page.getAttribute("html", "data-theme");
  assert.notEqual(nextTheme, initialTheme, "Theme toggle in TopNav should flip data-theme");

  const footerText = (await page.locator("footer").textContent()) ?? "";
  assert(!footerText.includes("Next.js"), "Footer should not show Next.js label");
  assert(!footerText.includes("v0.1.0"), "Footer should not show version label");

  // 2. Command Palette open (zero focus outline box), outside click close, Esc + G-chord navigation
  await page.keyboard.press("Control+k");
  const paletteDialog = page.getByRole("dialog", { name: /Command Palette/i });
  await paletteDialog.waitFor({ state: "visible" });
  const inputOutline = await paletteDialog
    .locator("input")
    .evaluate((el) => getComputedStyle(el).outlineStyle);
  assert.equal(inputOutline, "none", "Command palette input should not draw an outline box");
  await page.mouse.click(12, 12);
  await paletteDialog.waitFor({ state: "hidden" });

  await page.keyboard.press("Control+k");
  await paletteDialog.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await paletteDialog.waitFor({ state: "hidden" });
  await page.waitForTimeout(250);

  await page.keyboard.press("g");
  await page.keyboard.press("e");
  await page.waitForURL("**/experience", { waitUntil: "commit" });
  await page.getByRole("heading", { name: "Experience" }).waitFor({ state: "visible" });

  // 3. URL filter persistence + Intercepting modal lifecycle on /projects
  await page.goto(`${baseUrl}/projects?category=automation`, { waitUntil: "load" });
  await waitSplashGone();
  await page.reload({ waitUntil: "load" });
  await waitSplashGone();
  assert.match(page.url(), /\?category=automation/);
  await page.getByText("Enterprise Logistics AI Triage Agent").waitFor({ state: "visible" });

  await page.goto(`${baseUrl}/projects`, { waitUntil: "load" });
  await waitSplashGone();
  await page.locator('a[href="/projects/aegis"]').first().click();
  await page.waitForURL("**/projects/aegis", { waitUntil: "commit" });
  const modal = page.getByRole("dialog");
  await modal.waitFor({ state: "visible" });

  // Esc closes modal back to /projects
  await page.keyboard.press("Escape");
  await modal.waitFor({ state: "hidden" });
  await page.waitForURL(/\/projects$/, { waitUntil: "commit" });

  // Reopen modal -> clicking TopNav closes modal cleanly via @modal/[...catchAll]
  await page.locator('a[href="/projects/aegis"]').first().click();
  await modal.waitFor({ state: "visible" });
  await page.getByRole("link", { name: "Open Full Page" }).click();
  await page.waitForURL("**/projects/aegis");
  await waitSplashGone();
  assert.equal(await page.getByRole("dialog").count(), 0, "Full page should not render modal");

  // 4. Contact form ?topic=nda-walkthrough + validation + dry-run submit
  await page.goto(`${baseUrl}/contact?topic=nda-walkthrough`, { waitUntil: "load" });
  await waitSplashGone();
  const ndaRadio = page.getByRole("radio", {
    name: /NDA System Walkthrough/i,
  });
  assert.equal(await ndaRadio.getAttribute("aria-checked"), "true");

  await page.getByLabel("Name").fill("Verification Runner");
  await page.getByLabel("Email").fill("verify@example.com");
  await page.getByLabel("Message").fill("Automated E2E verification check with sufficient length.");
  await page.waitForTimeout(1700);
  await page.getByRole("button", { name: /Send Message/i }).click();
  await page.getByText(/Inquiry Logged|Message Sent/i).waitFor({ state: "visible" });

  assert.equal(runtimeErrors.length, 0, `Flow runtime errors:\n${runtimeErrors.join("\n")}`);
  await context.close();

  // 5. Reduced motion parity check
  const reducedCtx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const reducedPage = await reducedCtx.newPage();
  await reducedPage.goto(`${baseUrl}/`, { waitUntil: "load" });
  const h1Opacity = await reducedPage.locator("h1").evaluate((el) => getComputedStyle(el).opacity);
  assert.equal(h1Opacity, "1", "Hero h1 must remain visible under reducedMotion: reduce");
  await reducedPage.goto(`${baseUrl}/experience`, { waitUntil: "load" });
  const expOpacity = await reducedPage.locator("h1").evaluate((el) => getComputedStyle(el).opacity);
  assert.equal(expOpacity, "1", "Experience h1 must remain visible under reducedMotion: reduce");
  await reducedCtx.close();
}

async function main() {
  const screenshotDir =
    process.env.E2E_SCREENSHOT_DIR || join(os.tmpdir(), "codeprnv-audit-screenshots");
  await mkdir(screenshotDir, { recursive: true });

  await withNextServer("/", async (baseUrl) => {
    await verifySecurityAndStaticEndpoints(baseUrl);

    const browser = await chromium.launch({ headless: true });
    try {
      await runAxeAudit(browser, baseUrl, screenshotDir);
      await verifyInteractiveFlows(browser, baseUrl, screenshotDir);
    } finally {
      await browser.close();
    }
  });

  console.log(`All Phase 6 E2E, security header, and axe-core checks passed!`);
  console.log(`Screenshots saved in: ${screenshotDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
