import { test, expect } from "@playwright/test";

test("OH-0035", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  // await page.getByRole("textbox", { name: "Email" }).click();
  // await page.getByRole("textbox", { name: "Email" }).fill("alex123@gmail.com");
  // await page.getByRole("button", { name: "Sign in" }).click();

  await page
    .locator(
      "#app > div > div > div > div > form > fieldset:nth-child(1) > input"
    )
    .fill("alex123@gmail.com");
  await page.locator("#app > div > div > div > div > form > button").click();

  await expect(page.locator("#app")).toContainText("password can't be blank");
});
