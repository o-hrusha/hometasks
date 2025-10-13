import { test, expect } from "@playwright/test";

test("OH-0014", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  //  await page.getByRole("button", { name: "Sign in" }).click();
  await page.locator("#app > div > div > div > div > form > button").click();

  await expect(page.getByText("email can't be blank")).toBeVisible();
});
