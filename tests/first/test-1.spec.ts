// CDP - Chrome DevTool Protocol

// Puppeteer
// Playwright

import { chromium, test } from "@playwright/test";

test("run browsers", async () => {
  const browser = await chromium.launch({ headless: false });
  console.log(1);
  const context = await browser.newContext();
  console.log(1);
  const page1 = await browser.newPage();
  const page2 = await browser.newPage();

  const page3 = await browser.newPage();
  const page4 = await browser.newPage();
});

test("test page", async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await browser.newPage();

  // Locator, getBy...
  await page.locator("css selector, xpath").click();
  await page.getByRole("button").click();

  //
  await page.locator("css selector, xpath").fill("this is my first fill");
  await page
    .locator("css selector, xpath")
    .pressSequentially("this is my first fill");
});
