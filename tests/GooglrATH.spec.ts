import { test, expect } from '@playwright/test';
 
 
test('has title', async ({ page }) =>
  { await page.goto ("https://www.google.com/"); 
    await page.waitForTimeout(3000);
    
    await page.locator("//textarea[@name='q']").click();
    //await page.waitForTimeout(3000); 
    await page.locator("//textarea[@name='q']").fill("automation test hub reviews");
    await page.waitForTimeout(5000);
    await page.keyboard.press("Enter");
 
  });