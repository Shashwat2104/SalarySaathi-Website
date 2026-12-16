import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { isTopic } from "../../src/lib/contact";
import { site } from "../../src/lib/site";

const routes = [
  "/",
  "/features",
  "/features/attendance",
  "/features/payroll",
  "/features/advances-and-expenses",
  "/features/payslips",
  "/features/team-roles",
  "/pricing",
  "/help",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/refunds",
  "/delivery",
  "/delete-data",
];

const viewports = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 844, height: 390 },
];

/** See research/FEATURE_TRACEABILITY.md, section 2. */
const forbidden = [
  /biometric|fingerprint|iris scan/i,
  /face (match|recogni|attendance|scan)|(match|recogni[sz]e)s? faces/i,
  /geo-?fenc/i,
  /auto-?send|automatically (send|sent|share)|\bsen(d|ds|t)\b.*automatically/i,
  /\b(ESI|PF|EPF|TDS|tax|GST|labou?r law|statutory)[ -]complian/i,
  /bank-grade|military-grade|ISO ?27001|SOC ?2|100% secure/i,
  /\b(iPhone|iOS)\b/,
  /trusted by|testimonial|5-star|hurry|limited time/i,
  /(?=.*\bselfies?\b)(?=.*\b(delet|remov)\w*)(?=.*\b(7|seven) days?\b)/i,
];
const honest = /\b(no|not|never|cannot|nor|without)\b|^\s*You (need|want)\b|\?$/i;

for (const route of routes) {
  test.describe(route, () => {
    test("loads without errors", async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (message) => message.type() === "error" && problems.push(`console: ${message.text()}`));
      page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
      page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
      page.on("requestfailed", (request) => {
        const reason = request.failure()?.errorText;
        // The browser cancels a prefetch that it no longer needs.
        if (reason !== "net::ERR_ABORTED") problems.push(`${reason} ${request.url()}`);
      });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

      const broken = await page.locator("img").evaluateAll((images) =>
        Promise.all(
          (images as HTMLImageElement[]).map(async (image) => {
            image.loading = "eager";
            await image.decode().catch(() => {});
            return image.naturalWidth > 0 ? null : image.src;
          }),
        ),
      );
      expect(broken.filter(Boolean)).toEqual([]);
      expect(problems).toEqual([]);
    });

    test("fits every screen width", async ({ page }) => {
      await page.goto(route);
      for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect.soft(overflow, `overflow in pixels at ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(0);
      }
    });

    for (const viewport of [viewports[1], viewports[5]]) {
      test(`has no WCAG 2.2 AA violations at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto(route);
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
      });
    }

    test("makes no forbidden claim", async ({ page }) => {
      await page.goto(route);
      await page.locator("details").evaluateAll((all) => all.forEach((item) => item.setAttribute("open", "")));
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      const text = [await page.title(), description, await page.locator("body").innerText()].join("\n");
      const sentences = text.match(/[^.!?\n]+[.!?]?/g) ?? [];
      expect(sentences.filter((sentence) => forbidden.some((claim) => claim.test(sentence)) && !honest.test(sentence))).toEqual([]);
    });
  });
}

test("each route has its own title, description and canonical link", async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string | null>();
  for (const route of routes) {
    await page.goto(route);
    titles.add(await page.title());
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect.soft(description, `description of ${route}`).toBeTruthy();
    descriptions.add(description);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect.soft(new URL(canonical ?? "", site.url).href, `canonical of ${route}`).toBe(new URL(route, site.url).href);
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
});

test("every internal link and fragment resolves", async ({ page, request, baseURL }) => {
  const links = new Map<string, string>();
  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page.locator("a[href]").evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
    for (const href of hrefs) {
      if (new URL(href).origin === new URL(baseURL!).origin) links.set(href, route);
    }
  }
  expect(links.size).toBeGreaterThan(routes.length);

  const pages = new Map<string, { status: number; html: string }>();
  for (const [href, from] of links) {
    const { origin, pathname, search, searchParams, hash } = new URL(href);
    if (searchParams.has("topic")) expect.soft(isTopic(searchParams.get("topic")), `${href} on ${from}`).toBe(true);
    const url = origin + pathname + search;
    if (!pages.has(url)) {
      const response = await request.get(url);
      pages.set(url, { status: response.status(), html: await response.text() });
    }
    const target = pages.get(url)!;
    expect.soft(target.status, `${href} on ${from}`).toBe(200);
    if (hash) expect.soft(target.html.includes(`id="${decodeURIComponent(hash.slice(1))}"`), `${href} on ${from}`).toBe(true);
  }
});

test("unknown addresses show the 404 page", async ({ page }) => {
  for (const path of ["/no-such-page", "/features/no-such-feature"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator("main").getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
  }
});

test("the sitemap lists every route and robots.txt allows them", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(listed.sort()).toEqual(routes.map((route) => new URL(route, site.url).href).sort());

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${site.url}/sitemap.xml`);
  expect(robots).not.toMatch(/^Disallow: *\//m);
});

test("pages send the security headers", async ({ request }) => {
  for (const path of ["/", "/contact"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("object-src 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBeTruthy();
    expect(headers["permissions-policy"]).toBeTruthy();
    expect(headers["strict-transport-security"]).toContain("max-age=");
  }
});
