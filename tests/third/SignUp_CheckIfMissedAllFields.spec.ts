import { test, expect } from "@playwright/test";

test("OH-0032", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  // await page.getByRole("button", { name: "Sign up" }).click();

  // await expect(page.locator("#app")).toContainText("username can't be blank");
  // await expect(page.locator("#app")).toContainText("email can't be blank");

  await page.locator("#app > div > div > div > div > form > button").click();

  await expect(
    page.locator("#app > div > div > div > div > ul > li:nth-child(1)")
  ).toContainText("username can't be blank");
  await expect(
    page.locator("#app > div > div > div > div > ul > li:nth-child(2)")
  ).toContainText("email can't be blank");
});
