import { test, expect } from "@playwright/test";

test("OH-0004 Removing from the cart page", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="Cappuccino"]').click();
  await page.getByRole("button", { name: "Nah, I'll skip." }).click();
  await page.getByRole("link", { name: "Cart page" }).click();
  await page.getByRole("button", { name: "Remove one Cappuccino" }).click();
  await page
    .getByRole("button", { name: "Remove all Espresso", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Remove all Espresso Macchiato" })
    .click();
  await expect(page.getByRole("paragraph")).toContainText(
    "No coffee, go add some."
  );
});
