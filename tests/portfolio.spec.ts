import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".time")).toHaveText(/\d+:\d+ (AM|PM) IST/);
});

test("navigation, mobile dismissal and current section", async ({ page, isMobile }) => {
  const menu = page.getByRole("button", { name: "Open menu" });
  if (isMobile) {
    await menu.click();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole("heading", { name: "Frontend engineering" })).toBeInViewport();
  if (isMobile) await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("link", { name: "Let’s talk" }).click();
  await expect(page.getByRole("link", { name: "asjadusmani4@gmail.com" })).toBeInViewport();
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("case studies open and restore keyboard focus", async ({ page }) => {
  await page.getByRole("link", { name: "View projects" }).click();
  for (const name of ["Synapse", "NDEX", "Stitch & Style"]) {
    const project = page.getByRole("button", { name: "Explore " + name });
    await project.focus();
    await project.press("Enter");
    const dialog = page.getByRole("dialog", { name });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link").first()).toHaveAttribute("href", /^https:\/\//);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(project).toBeFocused();
  }
});

test("theme persists after reload", async ({ page }) => {
  const toggle = page.getByRole("button", { name: /Toggle light/ });
  await toggle.click();
  await page.reload();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await toggle.click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
});

test("public email, copy button and résumé request", async ({ page, context }) => {
  const address = "asjadusmani4@gmail.com";
  await expect(page.getByRole("link", { name: address })).toHaveAttribute(
    "href",
    "mailto:" + address,
  );
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
  await expect(page.getByRole("link", { name: "Request CV" })).toHaveAttribute(
    "href",
    "mailto:" + address + "?subject=R%C3%A9sum%C3%A9%20request",
  );
});

test("artwork loads and the page fits common viewport widths", async ({ page }) => {
  await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())));
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 660, 680, 820, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 880 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
      String(width),
    ).toBe(0);
    const heading = page.getByRole("heading", { level: 1 });
    expect(
      await heading.evaluate((el) => el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)),
    ).toBeLessThan(1.1);
  }
});
