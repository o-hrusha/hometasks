import { test, expect } from "@playwright/test";

test("OH-0005 Check 4$ discount coffee", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="Cappuccino"]').click();
  await expect(
    page.getByText(
      "It's your lucky day! Get an extra cup of Mocha for $4.espressochocolate"
    )
  ).toBeVisible();
  await page.getByRole("button", { name: "Yes, of course!" }).click();
  await page.getByRole("link", { name: "Cart page" }).click();
  await expect(page.getByText("(Discounted) Mocha$4.00 x 1")).toBeVisible();
});
