import { test, expect } from "@playwright/test";

test("OH-0001 Order espresso should be successful", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="checkout"]').click();

  await page.getByRole("textbox", { name: "Name" }).fill("alex");
  await page.getByRole("textbox", { name: "Email" }).fill("11@gmail.com");

  await page.getByRole("checkbox", { name: "Promotion checkbox" }).check();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(
    page.getByRole("button", { name: "Thanks for your purchase." })
  ).toBeVisible();
});
