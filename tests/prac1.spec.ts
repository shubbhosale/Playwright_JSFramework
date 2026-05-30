import { test, expect } from '@playwright/test';

test('Vtiger login', async ({ page }) => {

  await page.goto('http://localhost:100');

await page.locator("//b[contains(text(),'User Name')]/following::input[@name='user_name']").fill('admin');
await page.locator("//b[contains(text(),'Password')]/following::input[@name='user_password']").fill('admin');
await page.locator("//b[contains(text(),'Theme')]/following::select[@name='login_theme']").selectOption('orange');
await page.locator("//select[@name='login_language']/following::input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');
});

test('Vtiger invalid login', async ({ page }) => {

    await page.goto('http://localhost:100');

await page.locator("//b[contains(text(),'User Name')]/following::input[@name='user_name']").fill('admin123');
await page.locator("//b[contains(text(),'Password')]/following::input[@name='user_password']").fill('admin123');
await page.locator("//font[contains(text(),'Netscape 7.0+')]/preceding::input[@name='Login']").click()
});

test('Create lead', async ({ page }) => {

    await page.goto('http://localhost:100');

await page.locator("//b[contains(text(),'User Name')]/following::input[@name='user_name']").fill('admin');
await page.locator("//b[contains(text(),'Password')]/following::input[@name='user_password']").fill('admin');
await page.locator("//input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');

await page.locator("//a[text()='New Contact']/following::a[text()='New Lead']").click()
await page.locator("//td[text()='First Name:']/following::select[@name='salutationtype']").selectOption('Mr.');
await page.locator("//input[@name='firstname']/preceding::select[@name='salutationtype']").fill('Narendra');
await page.locator("//td[contains(text(),'Last Name:')]/preceding::input[@name='phone']").fill('11254522');
await page.locator("//td[contains(text(),'Mobile:')]/preceding::input[@name='lastname']").fill('Modi');
await page.locator("//td[contains(text(),'Company:')]/preceding::input[@name='mobile']").fill('8888811111');
await page.locator("//td[contains(text(),'Fax:')]/preceding::input[@name='company']").fill('BJP');
await page.locator("//td[contains(text(),'Designation')]/preceding::input[@name='fax']").fill('5552563');
await page.locator("//td[contains(text(),'Lead Source')]/preceding::input[@name='email']").fill('narendra11@email.com');
await page.locator("//td[contains(text(),'Website')]/preceding::select[@name='leadsource']").selectOption('Employee');
await page.locator("//td[contains(text(),'Industry:')]/preceding::input[@name='website']").fill('bjp.com');
await page.locator("//td[contains(text(),'Lead Status:')]/preceding::select[@name='industry']").selectOption('Government');
await page.locator("//td[contains(text(),'Annual')]/preceding::select[@name='leadstatus']").selectOption('Qualified');
await page.locator("//td[contains(text(),'Rating')]/preceding::input[@name='annualrevenue']").fill('1000000');
await page.locator("//td[contains(text(),'No Of')]/preceding::select[@name='rating']").selectOption('Active');
await page.locator("//td[contains(text(),'No Of')]/following::input[@name='noofemployees']").fill('10');
await page.locator("//td[contains(text(),'Assigned')]/following::input[@name='assigntype'][2]").click();
await page.locator("//td[contains(text(),'Assigned')]/following::input[@name='yahooid']").fill('namo@yahoo.com');
await page.locator("//td[contains(text(),'Street:')]/following::textarea[@name='lane']").fill('001 main street');
await page.locator("//td[contains(text(),'Street:')]/following::input[@name='code']").fill('11101');
await page.locator("//td[contains(text(),'Street:')]/following::input[@name='city']").fill('Delhi');
await page.locator("//td[contains(text(),'Street:')]/following::input[@name='country']").fill('India');
await page.locator("//td[contains(text(),'Street:')]/following::input[@name='state']").fill('Delhi');
await page.locator("//td[contains(text(),'Street:')]/following::input[@type='submit']").click();


});
