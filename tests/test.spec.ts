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
await page.locator("//b[contains(text(),'Theme')]/following::select[@name='login_theme']").selectOption('Aqua');
await page.locator("//input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');

await page.locator("//a[contains(text(),'New Account')]/preceding::a[contains(text(),'New Lead')]").click()
await page.locator("//td[text()='First Name:']/following::select[@name='salutationtype']").selectOption('Mr.');
await page.locator("//td[text()='First Name:']/following::input[@name='firstname']").fill('Narendra');
await page.locator("//td[text()='Phone:']/following::input[@name='phone']").fill('11254522');
await page.locator("//td[text()='Last Name:']/following::input[@name='lastname']").fill('Modi');
await page.locator("//td[text()='Mobile:']/following::input[@name='mobile']").fill('8888811111');
await page.locator("//td[text()='Company:']/following::input[@name='company']").fill('BJP');
await page.locator("//td[text()='Fax:']/following::input[@name='fax']").fill('5552563');
await page.locator("//td[text()='Email:']/following::input[@name='email']").fill('narendra11@email.com');
await page.locator("//td[text()='Email:']/following::select[@name='leadsource']").selectOption('Employee');
await page.locator("//td[text()='Email:']/following::input[@name='website']").fill('bjp.com');
await page.locator("//td[text()='Email:']/following::select[@name='industry']").selectOption('Government');
await page.locator("//td[text()='Email:']/following::select[@name='leadstatus']").selectOption('Qualified');
await page.locator("//td[text()='Email:']/following::input[@name='annualrevenue']").fill('1000000');
await page.locator("//td[text()='Email:']/following::select[@name='rating']").selectOption('Active');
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


test('Delete lead', async ({ page }) => {

  await page.goto('http://localhost:100');

await page.locator("//b[contains(text(),'User Name')]/following::input[@name='user_name']").fill('admin');
await page.locator("//b[contains(text(),'Password')]/following::input[@name='user_password']").fill('admin');
await page.locator("//b[contains(text(),'Theme')]/following::select[@name='login_theme']").selectOption('nature');
await page.locator("//select[@name='login_language']/following::input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');


await page.locator("//a[text()='Activities']/following::a[text()='Leads']").nth(0).click();
await page.locator("//td[contains(text(),'First Name:')]/following::input[@name='firstname']").fill('Narendra');
await page.locator("//td[contains(text(),'Last Name:')]/following::input[@name='lastname']").fill('Modi');
await page.locator("//td[contains(text(),'Last Name:')]/following::input[@value='Search']").click();
await page.locator("//td[contains(text(),'Last Name:')]/following::input[@name='selected_id']").nth(0).check();
await page.locator("//h3[contains(text(),'Lead List')]/following::input[@value='Delete']").click();
});

test('Create Account', async ({ page }) => {

  await page.goto('http://localhost:100');

await page.locator("//b[contains(text(),'User Name')]/following::input[@name='user_name']").fill('admin');
await page.locator("//b[contains(text(),'Password')]/following::input[@name='user_password']").fill('admin');
await page.locator("//b[contains(text(),'Theme')]/following::select[@name='login_theme']").selectOption('nature');
await page.locator("//select[@name='login_language']/following::input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');


await page.locator("//a[contains(text(),'New Potential')]/preceding::a[contains(text(),'New Account')]").click();
await page.locator("//td[contains(text(),'Account Name')]/following::input[@name='accountname']").fill('BJP');
await page.locator("//td[contains(text(),'Phone')]/following::input[@name='phone']").fill('8885555');
await page.locator("//td[contains(text(),'Website')]/following::input[@name='website']").fill('bjp.com');
await page.locator("//td[contains(text(),'Fax')]/following::input[@name='fax']").fill('sssaass');
await page.locator("//td[contains(text(),'Ticker')]/following::input[@name='tickersymbol']").fill('Orange lotus');
await page.locator("//td[contains(text(),'Other')]/following::input[@name='otherphone']").fill('9999966666');
await page.locator("//td[contains(text(),'Email')]/following::input[@name='email1']").fill('BJP@email.com');
await page.locator("//td[contains(text(),'Employees')]/following::input[@name='employees']").fill('225');
await page.locator("//td[contains(text(),'Ownership')]/following::input[@name='ownership']").fill('ss');
await page.locator("//td[contains(text(),'Rating')]/following::input[@name='rating']").fill('1');
await page.locator("//textarea[@name='description']/following::input[@type='submit']").click();
});

test('Delete Account', async ({ page }) => {

    await page.goto('http://localhost:100');

await page.locator("//b[contains(text(),'User Name')]/following::input[@name='user_name']").fill('admin');
await page.locator("//b[contains(text(),'Password')]/following::input[@name='user_password']").fill('admin');
await page.locator("//b[contains(text(),'Theme')]/following::select[@name='login_theme']").selectOption('nature');
await page.locator("//select[@name='login_language']/following::input[@name='Login']").click();
await expect(page).toHaveTitle('vtiger CRM - Commercial Open Source CRM');

await page.locator("//a[text()='Leads']/following::a[text()='Accounts']").nth(0).click();
await page.locator("//td[contains(text(),'Account Name')]/following::input[@name='accountname']").fill('BJP');
await page.locator("//td[contains(text(),'Account Name')]/following::input[@name='button']").click();
await page.locator("//td[contains(text(),'Account Name')]/following::input[@name='selected_id']").nth(0).check();
await page.locator("//td[contains(text(),'View')]/following::input[@value='Delete']").click();
});