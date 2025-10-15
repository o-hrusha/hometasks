import { test, expect } from "@playwright/test";
import { generateUniqueValue } from "../../helpers/generate-random-string";

test("OH-0013", async ({ page }) => {
  const username = generateUniqueValue("user");
  const email = `${username}`;

  await page.goto("https://demo.learnwebdriverio.com/register");
  await page.getByRole("textbox", { name: "Username" }).fill(username);
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill("test1313");
  await page.getByRole("button", { name: "Sign up" }).click();

  await expect(page.getByText("email is invalid")).toBeVisible();
});
