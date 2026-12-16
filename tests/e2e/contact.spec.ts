import { createServer } from "node:http";
import { expect, test, type Page } from "@playwright/test";

// The form limits messages per address. A new address for each run keeps a reused server from blocking the tests.
test.use({ extraHTTPHeaders: { "x-forwarded-for": `test-${Date.now()}` } });

let mailStatus = 200;
let sent: Record<string, unknown>[] = [];
const mail = createServer(async (request, response) => {
  let body = "";
  for await (const chunk of request) body += chunk;
  sent.push(JSON.parse(body));
  response.writeHead(mailStatus, { "Content-Type": "application/json" }).end("{}");
});

test.beforeAll(async () => {
  await new Promise<void>((resolve, reject) => mail.once("error", reject).listen(4010, "127.0.0.1", resolve));
});
test.afterAll(() => {
  mail.closeAllConnections();
  mail.close();
});
test.beforeEach(() => {
  mailStatus = 200;
  sent = [];
});

const field = (page: Page, name: "name" | "email" | "phone" | "topic" | "message") => page.locator(`main form [name="${name}"]`);
const submit = (page: Page) => page.getByRole("button", { name: "Send message" }).click();

async function fillForm(page: Page, url: string) {
  await page.goto(url, { waitUntil: "networkidle" });
  await field(page, "name").fill("Asha Devi");
  await field(page, "email").fill("asha@example.com");
  await field(page, "phone").fill("98765 43210");
  await field(page, "topic").selectOption("support");
  await field(page, "message").fill("I cannot open the Payroll tab.");
}

async function expectFormKept(page: Page) {
  const problem = page.locator("main form").getByRole("status");
  await expect(problem).toContainText(/not sent|could not confirm/i);
  await expect(problem.locator("[tabindex]")).toBeFocused();
  await expect(problem.locator('a[href^="mailto:"]')).toBeVisible();
  await expect(field(page, "name")).toHaveValue("Asha Devi");
  await expect(field(page, "email")).toHaveValue("asha@example.com");
  await expect(field(page, "phone")).toHaveValue("98765 43210");
  await expect(field(page, "topic")).toHaveValue("support");
  await expect(field(page, "message")).toHaveValue("I cannot open the Payroll tab.");
}

test("an empty form shows errors and moves focus to the first one", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  await submit(page);
  await expect(field(page, "name")).toBeFocused();
  for (const name of ["name", "email", "topic", "message"] as const) {
    await expect(field(page, name)).toHaveAttribute("aria-invalid", "true");
    await expect(field(page, name)).toHaveAccessibleDescription(/\S/);
  }
  await expect(field(page, "phone")).not.toHaveAttribute("aria-invalid", "true");

  await field(page, "name").fill("Asha Devi");
  await submit(page);
  await expect(field(page, "email")).toBeFocused();
  await expect(field(page, "name")).toHaveValue("Asha Devi");
  expect(sent).toEqual([]);
});

test("?topic= selects a topic and ignores an unknown one", async ({ page }) => {
  await page.goto("/contact?topic=privacy");
  await expect(field(page, "topic")).toHaveValue("privacy");
  await page.goto("/contact?topic=unknown");
  await expect(field(page, "topic")).toHaveValue("");
});

test("a valid message reaches the mail provider", async ({ page }) => {
  await fillForm(page, "/contact");
  await submit(page);
  await expect(page.getByRole("heading", { name: /was sent/i })).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ from: "website@example.com", to: ["owner@example.com"], reply_to: ["asha@example.com"] });
  expect(sent[0].text).toContain("I cannot open the Payroll tab.");
  expect(sent[0].text).toContain("+919876543210");
});

test("a provider failure shows an error and keeps the text", async ({ page }) => {
  mailStatus = 500;
  await fillForm(page, "/contact");
  await submit(page);
  await expectFormKept(page);
  expect(sent).toHaveLength(1);
});

test("missing email settings show an error and keep the text", async ({ page }) => {
  await fillForm(page, "http://localhost:3101/contact");
  await submit(page);
  await expectFormKept(page);
  expect(sent).toEqual([]);
});

test("a lost connection keeps the text", async ({ page, context }) => {
  await fillForm(page, "/contact");
  await page.route("**/contact", (route) => (route.request().method() === "POST" ? route.abort() : route.continue()));
  await submit(page);
  await expectFormKept(page);
  await context.setOffline(true);
  await submit(page);
  await expect(page.locator("main form").getByRole("status")).toContainText(/offline/i);
  await expectFormKept(page);
  expect(sent).toEqual([]);
});

test("the success message does not stay for the next request", async ({ page }) => {
  await fillForm(page, "/contact");
  await submit(page);
  await expect(page.getByRole("heading", { name: /was sent/i })).toBeVisible();
  await page.getByRole("contentinfo").getByRole("link", { name: "Delete your data" }).click();
  await page.getByRole("link", { name: "Send a deletion request" }).click();
  await expect(page).toHaveURL("/contact?topic=privacy");
  await expect(field(page, "topic")).toHaveValue("privacy");
  await expect(field(page, "message")).toHaveValue("");
});

test("the chosen topic stays after a visit to the privacy policy", async ({ page }) => {
  await page.goto("/contact?topic=access", { waitUntil: "networkidle" });
  await field(page, "topic").selectOption("support");
  await page.locator("main form").getByRole("link", { name: "privacy policy" }).click();
  await expect(page).toHaveURL("/privacy");
  await page.goBack();
  await expect(field(page, "topic")).toHaveValue("support");
});

test("the hidden field stops a robot without a false success", async ({ page }) => {
  await fillForm(page, "/contact");
  await page.locator('[name="website"]').evaluate((input: HTMLInputElement) => (input.value = "spam"));
  await submit(page);
  await expect(page.locator("main form").getByRole("status")).toContainText(/not sent/i);
  expect(sent).toEqual([]);
});

test("the sixth message from one address is refused", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `limit-${Date.now()}` });
  for (let i = 0; i < 5; i++) {
    await fillForm(page, "/contact");
    await submit(page);
    await expect(page.getByRole("heading", { name: /was sent/i })).toBeVisible();
  }
  await fillForm(page, "/contact");
  await submit(page);
  await expectFormKept(page);
  expect(sent).toHaveLength(5);
});

test("without JavaScript the page says that the form cannot send", async ({ request }) => {
  // Playwright does not show noscript content when it turns JavaScript off, so read the HTML.
  const html = await (await request.get("/contact")).text();
  expect(html).toMatch(/<noscript>.*This form needs JavaScript\..*<\/noscript>/);
});
