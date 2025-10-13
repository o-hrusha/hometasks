import { test, expect } from "@playwright/test";

test("OH-0015", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("alex123@gmail.com");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.locator("#app")).toContainText("password can't be blank");
});
