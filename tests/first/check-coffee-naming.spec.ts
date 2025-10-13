import { test, expect } from "@playwright/test";

test("OH-0002 Check coffee naming", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await expect(page.locator("#app")).toContainText("Espresso $10.00");
  await expect(page.locator("#app")).toContainText("Espresso Macchiato $12.00");
  await expect(page.locator("#app")).toContainText("Mocha $8.00");
  await expect(page.locator("#app")).toContainText("Americano $7.00");
});
