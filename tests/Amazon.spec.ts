import { test, expect } from '@playwright/test';

test('Amazon add to cart', async ({ page }) => {
  await page.goto('https://www.amazon.in');

  await page.locator("//input[@placeholder='Search Amazon.in']").fill('iPhone 17 Pro');
  await page.locator("//input[@id='nav-search-submit-button']").click();

  // Click first product
  await page.locator("//div[@data-component-type='s-search-result']").nth(0).click();

  // Wait for new tab and switch
  const pages = page.context().pages();
  const newPage = pages[pages.length - 1];

  // Click Add to Cart
  await newPage.locator("#add-to-cart-button").click();
});