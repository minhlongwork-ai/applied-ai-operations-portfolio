import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const projectSlugs = [
  "ai-content-generator",
  "manufacturing-resource-audit",
  "student-helper",
  "gesture-driven-experience",
];

test("redirects the root route to English", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

for (const locale of ["en", "vi"] as const) {
  test(`${locale} home renders complete primary sections`, async ({ page }) => {
    await page.goto(`/${locale}`);

    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#work")).toBeVisible();
    await expect(page.locator("#capabilities")).toBeVisible();
    await expect(page.locator("#journey")).toBeVisible();
    await expect(page.locator("#about")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();
    await expect(
      page.locator(`a[download][href="/cv/le-minh-long-cv-${locale}.pdf"]`).first(),
    ).toBeVisible();
  });

  test(`${locale} home has no serious accessibility violations`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("locale switch keeps the active case-study slug", async ({ page }) => {
  await page.goto("/en/work/student-helper");
  await page.getByTestId("locale-switch").click();
  await expect(page).toHaveURL(/\/vi\/work\/student-helper$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  await expect(
    page.getByRole("heading", { level: 1, name: "Sản phẩm Vận hành Gia sư" }),
  ).toBeVisible();
});

test("theme toggle switches between resolved themes", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("home hydrates without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/en");
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", /light|dark/);
  expect(errors).toEqual([]);
});

test("all localized project routes render", async ({ page }) => {
  for (const locale of ["en", "vi"] as const) {
    for (const slug of projectSlugs) {
      const response = await page.goto(`/${locale}/work/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator(".case-sections")).toBeVisible();
      await expect(page.locator(".case-status")).toBeVisible();
      await expect(page.locator(".demo-access-note")).toBeVisible();
      await expect(page.locator(".case-hero a[target=\"_blank\"]").first()).toBeVisible();

      const evidenceCards = page.locator(".evidence-card");
      expect(await evidenceCards.count()).toBeGreaterThanOrEqual(2);
      for (let index = 0; index < (await evidenceCards.count()); index += 1) {
        const card = evidenceCards.nth(index);
        await expect(card.locator("img")).toHaveAttribute("alt", /\S/);
        await expect(card.locator("figcaption p")).not.toBeEmpty();
      }

      await expect(page.locator(".project-pager a")).toHaveCount(2);
    }
  }
});

test("missing project route returns a localized 404", async ({ page }) => {
  const response = await page.goto("/vi/work/not-a-project");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("Trang này nằm ngoài hệ thống hiện tại.")).toBeVisible();
});

test("external links are explicit and safe", async ({ page }) => {
  await page.goto("/en");
  const links = page.locator('a[target="_blank"]');
  expect(await links.count()).toBeGreaterThanOrEqual(4);

  for (let index = 0; index < (await links.count()); index += 1) {
    const link = links.nth(index);
    await expect(link).toHaveAttribute("href", /^https:\/\//);
    await expect(link).toHaveAttribute("rel", /noreferrer/);
  }
});

test("mobile navigation opens, links, and closes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/en");
  const toggle = page.getByTestId("mobile-menu-toggle");

  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#mobile-navigation")).toBeVisible();
  await page.locator('#mobile-navigation a[href="/en#work"]').click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("keyboard focus starts with the skip link", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("reduced motion disables visible CSS transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const transitionDuration = await page.locator(".button-primary").first().evaluate((element) =>
    getComputedStyle(element).transitionDuration,
  );
  expect(["0s", "0.00001s", "1e-05s"]).toContain(transitionDuration);
});

test("supported viewport widths do not overflow horizontally", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/en");
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      dimensions.viewport + 1,
    );
  }
});
