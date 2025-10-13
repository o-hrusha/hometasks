import { test, expect } from "@playwright/test";

test("OH-0036", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  // await page.getByRole("textbox", { name: "Email" }).fill("alex123@gmail.com");
  // await page.getByRole("textbox", { name: "Password" }).fill("test1313");
  // await page.getByRole("button", { name: "Sign in" }).click();

  await page
    .locator(
      "#app > div > div > div > div > form > fieldset:nth-child(1) > input"
    )
    .fill("alex123@gmail.com");
  await page
    .locator(
      "#app > div > div > div > div > form > fieldset:nth-child(2) > input"
    )
    .fill("test1313");
  await page.locator("#app > div > div > div > div > form > button").click();

  await expect(
    page.locator("#app > nav > div > ul > li:nth-child(4) > a")
  ).toBeVisible();
});
