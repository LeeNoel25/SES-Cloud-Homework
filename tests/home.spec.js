// tests/home.spec.js
const { test, expect } = require("@playwright/test");

test("homepage loads and shows header", async ({ page }) => {
  await page.goto("/"); // uses baseURL from playwright.config.js
  await expect(page).toHaveTitle(/Drool/i);
  await expect(page.locator(".header_section")).toBeVisible();
});

test("menu toggle works", async ({ page }) => {
  await page.goto("/");
  await page.click(".custom_menu-btn button");
  await expect(page.locator("#myNav")).toHaveClass(/menu_width/);
});
