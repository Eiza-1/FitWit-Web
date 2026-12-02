import { expect, test, type BrowserContext, type Page } from "@playwright/test";

type Region = "west-africa" | "global";

async function setRegion(context: BrowserContext, region: Region) {
  await context.addCookies([{ name: "fw-region", value: region, url: "http://localhost:3200" }]);
}

const footerSwitch = (page: Page) =>
  page.getByRole("contentinfo").getByRole("link", { name: /^Region:/ });

test("no country and no cookie shows Global", async ({ page }) => {
  await page.goto("/");
  await expect(footerSwitch(page)).toContainText("Global");
});

test("the switch changes region on the same page and remembers it", async ({ page }) => {
  await page.goto("/about");
  await footerSwitch(page).click();
  await page.waitForURL(/\/about$/);
  await expect(footerSwitch(page)).toContainText("West Africa");
  await page.goto("/");
  await expect(footerSwitch(page)).toContainText("West Africa");
});

test("the switch works without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/contact");
  await footerSwitch(page).click();
  await page.waitForURL(/\/contact$/);
  await expect(footerSwitch(page)).toContainText("West Africa");
  await context.close();
});

test("a saved region is used, and the builder credit stays last", async ({ page, context }) => {
  await setRegion(context, "west-africa");
  await page.goto("/");
  await expect(footerSwitch(page)).toContainText("West Africa");
  const last = page.getByRole("contentinfo").locator("p").last();
  await expect(last).toContainText("Eiza™");
});

const nigerian = /Jollof|Suya|Egusi|Nigerian|African/;

test("Global shows no Nigerian food or copy", async ({ page }) => {
  for (const path of ["/", "/nutrition", "/about"]) {
    await page.goto(path);
    await expect(page.locator("main"), path).not.toContainText(nigerian);
  }
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Mac and cheese" })).toBeVisible();
});

test("West Africa keeps today's food and copy", async ({ page, context }) => {
  await setRegion(context, "west-africa");
  await page.goto("/");
  await expect(page.getByText("Jollof rice, 1 plate")).toBeAttached();
  await expect(page.getByText("FitWit starts with Nigerian and African kitchens")).toBeVisible();
  await page.goto("/about");
  await expect(page.getByText("African-first innovation")).toBeVisible();
});

test("Global plays a muted looping video behind the hero, and it can be paused", async ({
  page,
}) => {
  await page.goto("/");
  const video = page.locator("main section").first().locator("video");
  await expect(video).toHaveJSProperty("muted", true);
  await expect(video).toHaveAttribute("loop", "");
  await expect
    .poll(() => video.evaluate((node: HTMLVideoElement) => node.currentSrc))
    .toMatch(/\/videos\/[a-z-]+\.(webm|mp4)$/);
  await page.getByRole("button", { name: "Pause background video" }).click();
  await expect(video).toHaveJSProperty("paused", true);
  await expect(page.getByRole("button", { name: "Play background video" })).toBeVisible();
});

test("Global with reduced motion shows the poster and never loads the video", async ({ page }) => {
  const videoRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/videos/")) videoRequests.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(1500);
  await expect(page.locator("main video")).toHaveCount(0);
  await expect(page.getByRole("img", { name: /deadlift/i })).toBeVisible();
  expect(videoRequests).toEqual([]);
});

test("West Africa keeps the pull-up photo and no video", async ({ page, context }) => {
  await setRegion(context, "west-africa");
  await page.goto("/");
  await expect(page.locator("main video")).toHaveCount(0);
  await expect(page.getByRole("img", { name: /pulls up to a bar/ })).toBeVisible();
});

for (const [random, clip] of [
  [0, "deadlift"],
  [0.5, "boxer-ropes"],
  [0.9999, "hand-wraps"],
] as const) {
  test(`Global can open on the ${clip} clip`, async ({ page }) => {
    await page.addInitScript((value) => {
      Math.random = () => value;
    }, random);
    await page.goto("/");
    await expect
      .poll(() => page.locator("main video").evaluate((node: HTMLVideoElement) => node.currentSrc))
      .toMatch(new RegExp(`/videos/${clip}\\.(webm|mp4)$`));
  });
}
