import { expect, test } from "@playwright/test";

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("product menu works from the keyboard", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Product" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const main = page.getByRole("navigation", { name: "Main" });
    await page.keyboard.press("Tab");
    await expect(main.getByRole("link", { name: /^Train/ })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/train");
  });

  test("product menu closes on outside click", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Product" });
    await toggle.click();
    await page.mouse.click(300, 600);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("skip link moves focus to the content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
  });
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("traps focus, locks scroll, closes and restores focus", async ({ page }) => {
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).toBe(
      "hidden",
    );
    for (let i = 0; i < 16; i += 1) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const active = document.activeElement;
        return active === document.body || Boolean(active?.closest("dialog"));
      });
      expect(inside).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();
  });

  test("navigates and closes", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByRole("link", { name: "Nutrition" }).click();
    await expect(page).toHaveURL("/nutrition");
    await expect(menu).toBeHidden();
  });
});

test("showcase tabs respond to click and arrow keys", async ({ page }) => {
  await page.goto("/");
  const tab = (name: string) => page.getByRole("tab", { name });
  await expect(tab("Dashboard")).toHaveAttribute("aria-selected", "true");
  await tab("Nutrition").click();
  await expect(page.getByRole("tabpanel")).toContainText("A suggestion. Your decision.");
  await expect(page.getByRole("img", { name: "Concept preview: Nutrition screen" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(tab("AI Coach")).toBeFocused();
  await expect(tab("AI Coach")).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(tab("Progress")).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  await expect(tab("Dashboard")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Concept preview with sample data.")).toBeVisible();
});

test("meal demo waits for confirmation", async ({ page, context }) => {
  await context.addCookies([
    { name: "fw-region", value: "west-africa", url: "http://localhost:3200" },
  ]);
  await page.goto("/");
  await page.getByRole("button", { name: "Suya" }).click();
  await page.getByRole("button", { name: "More" }).click();
  await page.getByRole("button", { name: "Yes, that's it" }).click();
  await expect(page.getByText("You confirmed 2 sticks of suya.")).toBeVisible();
  await expect(page.getByText("No recognition runs on this page")).toBeVisible();
});

test("FAQ opens with keyboard and without JavaScript", async ({ page, browser, isMobile }) => {
  await page.goto("/");
  const question = page.locator("summary", { hasText: "Will FitWit be free?" });
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Pricing has not been decided.")).toBeVisible();

  test.skip(isMobile, "checked once");
  const context = await browser.newContext({ javaScriptEnabled: false });
  const plain = await context.newPage();
  await plain.goto("http://localhost:3200/");
  await plain.locator("summary", { hasText: "When will FitWit launch?" }).click();
  await expect(plain.getByText("We have not announced a date")).toBeVisible();
  await context.close();
});

test("rep scrubber counts a full squat", async ({ page }) => {
  await page.goto("/coach");
  const slider = page.getByRole("slider");
  await slider.focus();
  await page.keyboard.press("End");
  await expect(page.getByText("Depth reached.")).toBeVisible();
  await page.keyboard.press("Home");
  await expect(page.getByTestId("rep-count")).toHaveText("1");
});

test("set logger totals completed sets", async ({ page }) => {
  await page.goto("/train");
  await expect(page.getByText("480 kg lifted")).toBeVisible();
  await page.getByRole("button", { name: "Done, set 2" }).click();
  await expect(page.getByText("960 kg lifted")).toBeVisible();
});

test("reduced motion disables movement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const style = await page.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    drift: getComputedStyle(document.querySelector(".drift") ?? document.body).animationName,
    hero: getComputedStyle(document.querySelector(".hero-photo") ?? document.body)
      .animationDuration,
  }));
  expect(style.scroll).toBe("auto");
  expect(style.drift).toBe("none");
  expect(Number.parseFloat(style.hero)).toBeLessThan(0.001);
});
