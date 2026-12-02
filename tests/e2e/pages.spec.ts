import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const paths = [
  "/",
  "/product",
  "/train",
  "/nutrition",
  "/coach",
  "/progress",
  "/community",
  "/about",
  "/waitlist",
  "/waitlist/remove",
  "/contact",
  "/privacy",
  "/terms",
  "/credits",
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

for (const path of paths) {
  test(`${path} renders cleanly and passes axe`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/FitWit/);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`),
    ).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("every internal link and anchor resolves", async ({ page, request }) => {
  test.slow();
  const targets = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const links = await page
      .locator("a[href^='/']")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
    links.forEach((link) => targets.add(link));
  }
  for (const target of targets) {
    const [path, hash] = target.split("#");
    const response = await request.get(path || "/");
    expect(response.status(), target).toBe(200);
    if (hash) expect(await response.text(), target).toContain(`id="${hash}"`);
  }
});

test("no store links, and the correct attribution", async ({ page }) => {
  test.slow();
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("a[href*='apps.apple.com'], a[href*='play.google.com']")).toHaveCount(
      0,
    );
    await expect(page.getByText("A Synapses Technology product.")).toBeVisible();
    await expect(page.getByText("© 2026 Synapses Technology. All rights reserved.")).toBeVisible();
    await expect(page.getByText("Synapses X Eiza™", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Eiza™", exact: true }),
    ).toHaveAttribute("href", "https://github.com/Eiza-1");
  }
});

test("home leads with the promise and both platforms", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /train smarter\.\s*live stronger\./i,
  );
  await expect(page.getByRole("link", { name: "Get Early Access" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Coming to iOS" })).toBeAttached();
  await expect(page.getByRole("heading", { name: "Coming to Android" })).toBeAttached();
});

test("security headers are present and nonces are unique", async ({ request }) => {
  const first = (await request.get("/")).headers();
  const second = (await request.get("/")).headers();
  expect(first["content-security-policy"]).toContain("'strict-dynamic'");
  expect(first["content-security-policy"]).not.toBe(second["content-security-policy"]);
  expect(first["x-content-type-options"]).toBe("nosniff");
  expect(first["x-frame-options"]).toBe("DENY");
  expect(first["x-powered-by"]).toBeUndefined();
});

test("an injected inline script is blocked by the policy", async ({ page }) => {
  await page.goto("/");
  const ran = await page.evaluate(() => {
    const div = document.createElement("div");
    div.innerHTML = `<img src="data:," onerror="window.__ran = true">`;
    document.body.append(div);
    return new Promise((resolve) => setTimeout(() => resolve("__ran" in window), 400));
  });
  expect(ran).toBe(false);
});

test("an unapproved build asks not to be indexed", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
});

test("legal pages are marked as drafts", async ({ page }) => {
  for (const path of ["/privacy", "/terms"]) {
    await page.goto(path);
    await expect(page.getByText("Draft for review.")).toBeVisible();
  }
});

test("unknown pages return 404 with a way back", async ({ page }) => {
  const response = await page.goto("/nope");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Back to FitWit" }).click();
  await expect(page).toHaveURL("/");
});

for (const width of [320, 360, 414, 768, 1024, 1280, 1920, 2560]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "widths are set explicitly");
    test.slow();
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test("a late webfont never re-lays out the page", async ({ page }) => {
  await page.goto("/");
  // Next adds a "Fallback" face built from local Arial; it never downloads, so only webfonts count.
  const displays = await page.evaluate(() =>
    [...document.fonts]
      .filter((font) => !font.family.endsWith(" Fallback"))
      .map((font) => font.display),
  );
  expect(displays.length).toBeGreaterThan(0);
  expect(displays.every((display) => display === "optional")).toBe(true);
});
