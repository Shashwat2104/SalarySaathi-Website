import { expect, test } from "@playwright/test";

// "networkidle" waits for hydration, so the first click is not lost.
const hydrated = { waitUntil: "networkidle" } as const;

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens, and Escape closes it and returns focus", async ({ page }) => {
    await page.goto("/", hydrated);
    const menu = page.locator("#mobile-menu");
    const button = page.locator('[aria-controls="mobile-menu"]');
    await expect(menu).toBeHidden();

    await button.click();
    await expect(menu).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");

    await menu.getByRole("link").first().focus();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });

  test("closes after navigation", async ({ page }) => {
    await page.goto("/", hydrated);
    await page.locator('[aria-controls="mobile-menu"]').click();
    const menu = page.locator("#mobile-menu");
    await menu.getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL("/pricing");
    await expect(menu).toBeHidden();
    // The home page stays in the document but hidden. Role locators skip it.
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
});

test("the mobile menu closes on a tap on the logo and on Back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/pricing", hydrated);
  const menu = page.locator("#mobile-menu");
  await page.locator('[aria-controls="mobile-menu"]').click();
  await page.getByRole("banner").getByRole("link", { name: "SalarySaathi" }).click();
  await expect(page).toHaveURL("/");
  await expect(menu).toBeHidden();
  await page.locator('[aria-controls="mobile-menu"]').click();
  await expect(menu).toBeVisible();
  await page.goBack();
  await expect(menu).toBeHidden();
});

test("the skip link is the first stop and moves focus to the content", async ({ page }) => {
  await page.goto("/", hydrated);
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to/i });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

for (const route of ["/pricing", "/help"]) {
  test(`questions on ${route} open and close with the keyboard`, async ({ page }) => {
    await page.goto(route, hydrated);
    const question = page.locator("main details").first();
    const answer = question.locator("p").first();
    await expect(answer).toBeHidden();
    await question.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(answer).toBeVisible();
    await page.keyboard.press("Space");
    await expect(answer).toBeHidden();
  });
}

test("the plan finder gives the right plan at each limit", async ({ page }) => {
  await page.goto("/pricing", hydrated);
  const staff = page.getByLabel(/active staff/i);
  const cases: [string, RegExp][] = [
    ["5", /free/i],
    ["6", /starter/i],
    ["10", /starter/i],
    ["11", /business/i],
    ["75", /business/i],
    ["76", /custom|contact/i],
  ];
  for (const [value, plan] of cases) {
    await staff.fill(value);
    await expect(staff).toHaveAccessibleDescription(plan);
    await expect(staff).not.toHaveAttribute("aria-invalid", "true");
  }
  for (const value of ["0", "-1", "2.5"]) {
    await staff.fill(value);
    await expect(staff).toHaveAttribute("aria-invalid", "true");
    await expect(staff).not.toHaveAccessibleDescription(/free|starter|business|custom/i);
  }
});
