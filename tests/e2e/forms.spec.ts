import { expect, test, type Page } from "@playwright/test";

async function fillWaitlist(page: Page) {
  await page.goto("/waitlist?from=hero");
  await page.getByLabel("Email address").fill("person@example.com");
  await page.getByText("Android", { exact: true }).click();
  await page.getByLabel(/Email me about early access/).check();
}

const reply = (page: Page, url: string, status: number, body: object) =>
  page.route(`**${url}`, (route) => route.fulfill({ status, json: body }));

const submit = (page: Page) => page.getByRole("button", { name: "Join the Waitlist" }).click();
const form = (page: Page) => page.getByRole("form", { name: "Join the waitlist" });

test("waitlist explains missing fields and sends nothing", async ({ page }) => {
  let calls = 0;
  await page.route("**/api/waitlist", (route) => {
    calls += 1;
    return route.abort();
  });
  await page.goto("/waitlist");
  await submit(page);
  await expect(page.getByText("Enter your email address.")).toBeVisible();
  await expect(page.getByText(/Tick this box/)).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeFocused();
  await expect(page.getByLabel("Email address")).toHaveAttribute("aria-invalid", "true");
  expect(calls).toBe(0);
});

test("waitlist succeeds with a mocked response and sends the right data", async ({ page }) => {
  await reply(page, "/api/waitlist", 201, { status: "created", confirmationSent: true });
  await fillWaitlist(page);
  const request = page.waitForRequest("**/api/waitlist");
  await submit(page);
  expect((await request).postDataJSON()).toMatchObject({
    email: "person@example.com",
    platform: "android",
    consent: true,
    marketing: false,
    source: "hero",
  });
  await expect(page.getByRole("heading", { name: "You're on the FitWit waitlist." })).toBeFocused();
  await expect(page.getByText("A confirmation email is on its way.")).toBeVisible();
});

test("waitlist does not promise an email that was not sent", async ({ page }) => {
  await reply(page, "/api/waitlist", 201, { status: "created", confirmationSent: false });
  await fillWaitlist(page);
  await submit(page);
  await expect(page.getByText("Your place is saved.")).toBeVisible();
  await expect(page.getByText("on its way")).toHaveCount(0);
});

for (const [name, status, body, message] of [
  ["duplicate", 409, { status: "duplicate" }, "That address is already on the list."],
  ["rate limit", 429, { status: "rate_limited" }, "Too many attempts."],
  ["outage", 503, { status: "unavailable" }, "The waitlist is unavailable right now."],
  ["server error", 500, {}, "The waitlist is unavailable right now."],
  ["unexpected 200", 200, {}, "The waitlist is unavailable right now."],
  ["unconfirmed 201", 201, {}, "The waitlist is unavailable right now."],
  ["server validation", 400, { errors: { email: "Server says no." } }, "Server says no."],
] as const) {
  test(`waitlist handles ${name}`, async ({ page }) => {
    await reply(page, "/api/waitlist", status, body);
    await fillWaitlist(page);
    await submit(page);
    await expect(form(page).getByText(message)).toBeVisible();
    await expect(page.getByText("You're on the FitWit waitlist.")).toHaveCount(0);
  });
}

test("waitlist handles a dropped connection", async ({ page }) => {
  await page.route("**/api/waitlist", (route) => route.abort());
  await fillWaitlist(page);
  await submit(page);
  await expect(page.getByText("We couldn't confirm your registration.")).toBeVisible();
});

test("waitlist shows progress and blocks double submission", async ({ page }) => {
  await page.route("**/api/waitlist", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.fulfill({ status: 201, json: { status: "created", confirmationSent: false } });
  });
  await fillWaitlist(page);
  await submit(page);
  await expect(page.getByRole("button", { name: "Joining" })).toBeDisabled();
  await expect(page.getByText("Your place is saved.")).toBeVisible();
});

test("the real unconfigured API refuses honestly", async ({ page }) => {
  await fillWaitlist(page);
  await submit(page);
  await expect(page.getByText("The waitlist is unavailable right now.")).toBeVisible();
});

test("APIs reject cross-site, oversized and read requests", async ({ request, baseURL }) => {
  const origin = baseURL ?? "";
  const cross = await request.post("/api/waitlist", {
    data: {},
    headers: { origin: "https://evil.test" },
  });
  expect(cross.status()).toBe(403);
  const large = await request.post("/api/waitlist", {
    data: { email: "x".repeat(10_000) },
    headers: { origin },
  });
  expect(large.status()).toBe(413);
  expect((await request.get("/api/waitlist")).status()).toBe(405);
  expect((await request.get("/api/contact")).status()).toBe(405);
});

test("contact form validates, then sends with a mocked response", async ({ page }) => {
  await reply(page, "/api/contact", 200, { status: "sent" });
  await page.goto("/contact");
  const send = page.getByRole("button", { name: "Send message" });
  await send.click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await page.getByLabel("Name", { exact: true }).fill("Ada");
  await page.getByLabel("Email address").fill("ada@example.com");
  await page.getByLabel("Message").fill("A question about early access.");
  await send.click();
  await expect(page.getByText("Your message has been sent.")).toBeVisible();
});

test("contact form reports failure", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Name", { exact: true }).fill("Ada");
  await page.getByLabel("Email address").fill("ada@example.com");
  await page.getByLabel("Message").fill("A question about early access.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Contact is unavailable right now.")).toBeVisible();
});

test("removal page reports the real result", async ({ page }) => {
  await reply(page, "/api/waitlist/remove", 200, { status: "removed" });
  await page.goto("/waitlist/remove?token=abc.def");
  await page.getByRole("button", { name: "Delete my details" }).click();
  await expect(page.getByText("Your details have been deleted.")).toBeVisible();
});
