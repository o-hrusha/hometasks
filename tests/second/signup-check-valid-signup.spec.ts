import { test, expect } from "@playwright/test";
import { generateUniqueValue } from "../../helpers/generate-random-string";
//  Использовать библиотеку фейкер

test("OH-0011", async ({ page }) => {
  const username = generateUniqueValue("user");
  const email = `${username}@gmail.com`;
  const password = "test1313";

  await page.goto("https://demo.learnwebdriverio.com/register");
  await page.getByRole("textbox", { name: "Username" }).fill(username);
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Sign up" }).click();

  await expect(page.getByRole("link", { name: username })).toBeVisible();
});
