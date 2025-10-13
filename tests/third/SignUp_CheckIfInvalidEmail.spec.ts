import { test, expect } from "@playwright/test";

// Функция для генерации уникального имени пользователя и электронной почты
function generateUniqueValue(base: string) {
  const uniqueSuffix = Date.now() + Math.floor(Math.random() * 1000); // Таймстемп + случайное число для уникальности
  return `${base}${uniqueSuffix}`;
}

test("OH-0033", async ({ page }) => {
  const username = generateUniqueValue("user"); // Например, alex1695653953456
  const email = `${username}`; // Используем тот же уникальный суффикс для email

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
    page.locator("#app > div > div > div > div > ul > li")
  ).toBeVisible();
});
