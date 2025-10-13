import { test, expect } from "@playwright/test";

// Функция для генерации уникального имени пользователя и электронной почты
function generateUniqueValue(base: string) {
  const uniqueSuffix = Date.now() + Math.floor(Math.random() * 1000); // Таймстемп + случайное число для уникальности
  return `${base}${uniqueSuffix}`;
}

test("OH-0031", async ({ page }) => {
  const username = generateUniqueValue("user"); // Например, alex1695653953456
  const email = `${username}@gmail.com`; // Используем тот же уникальный суффикс для email

  // await page.goto("https://demo.learnwebdriverio.com/register");
  // await page.getByRole("textbox", { name: "Username" }).fill(username);
  // await page.getByRole("textbox", { name: "Email" }).fill(email);
  // await page.getByRole("textbox", { name: "Password" }).fill("test1313");
  // await page.getByRole("button", { name: "Sign up" }).click();

  // await expect(page.getByRole("link", { name: username })).toBeVisible();

  await page.goto("https://demo.learnwebdriverio.com/register");
  await page
    .locator(
      "#app > div > div > div > div > form > fieldset:nth-child(1) > input"
    )
    .fill(username);
  await page
    .locator(
      "#app > div > div > div > div > form > fieldset:nth-child(2) > input"
    )
    .fill(email);
  await page
    .locator(
      "#app > div > div > div > div > form > fieldset:nth-child(3) > input"
    )
    .fill("test1313");
  await page.locator("#app > div > div > div > div > form > button").click();

  await expect(
    page.locator("#app > nav > div > ul > li:nth-child(4) > a")
  ).toBeVisible();
});
