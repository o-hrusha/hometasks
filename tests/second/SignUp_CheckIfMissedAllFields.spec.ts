import { test, expect } from "@playwright/test";

test("OH-0012", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  await page.getByRole("button", { name: "Sign up" }).click();

  await expect(page.locator("#app")).toContainText("username can't be blank");
  await expect(page.locator("#app")).toContainText("email can't be blank");
});
