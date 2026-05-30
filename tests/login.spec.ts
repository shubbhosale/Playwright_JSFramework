import { test, expect } from "@playwright/test";

test('Vtiger login', async ({ page }) => {

  await page.goto('http://localhost:100');

await page.locator("//input[@name='user_name']").fill('admin');
await page.locator("//input[@name='user_password']").fill('admin');
await page.locator("//select[@name='login_theme']").selectOption('orange');
await page.locator("//input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');

//await page.locator("//a[contains(text(),'Leads')]").click()
await page.locator("//a[contains(text(),'New Lead')]").click()

await page.locator('//select[@name="salutationtype"]').selectOption('Mr.');
await page.locator('//input[@name="firstname"]').fill('Virat');
await page.locator('//input[@name="lastname"]').fill('Kohli');
await page.locator('//input[@name="company"]').fill('RCB');
await page.locator('//input[@name="designation"]').fill('Captain');
await page.locator('//select[@name="leadsource"]').selectOption('Employee');
await page.locator('//select[@name="industry"]').selectOption('Other');
await page.locator('//input[@name="annualrevenue"]').fill('200000000');
await page.locator('//input[@name="yahooid"]').fill('vk@yahoo.com')
await page.locator('//input[@name="phone"]').fill('245896582');
await page.locator('//input[@name="mobile"]').fill('9988556699');
await page.locator('//input[@name="fax"]').fill('55256636');
//await page.locator('//input[@name="description"]').fill('Delhi & District Cricket Association Ferozeshah Kotla Ground New Delhi-110002');

await page.locator('//input[@name="button"]').nth(0).click();

await page.locator("//a[contains(text(),'Leads')]").click()
await page.locator('//input[@name="lastname"]').nth(1).fill('Kohli');
await page.locator('//input[@name="button"]').nth(1).click();
await page.locator('//input[@name="selected_id"]').nth(0).check();
await page.locator('//input[@value="Delete"]').click();
//await page.locator("//a[contains(text(),'Logout')]").click()

await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
await page.pause();
});