import { test, expect } from "@playwright/test";

test("OH-0016", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await page.getByRole("textbox", { name: "Email" }).fill("alex123@gmail.com");
  await page.getByRole("textbox", { name: "Password" }).fill("test1313");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByRole("link", { name: "alex123" })).toBeVisible();
});
