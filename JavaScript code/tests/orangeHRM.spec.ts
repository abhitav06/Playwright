import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');

test('has title', async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const userfield = page.locator("xpath=//label[text()='Username']//parent::div//following-sibling::div//input[contains(@name,'username')]");
    await userfield.fill('Admin');

    const passwordField = page.locator("xpath=//label[text()='Password']//parent::div//following-sibling::div//input[contains(@type,'password')]");
    await passwordField.fill('admin123');

    const loginbtn = page.locator("xpath=//button[@type='submit']");
    await loginbtn.click();

    const myInfo = page.locator("xpath=//span[text()='My Info']");
    await myInfo.click();

    const natinalityCaret = page.locator("xpath=//label[text()='Nationality']//parent::div//following-sibling::div//div[@class='oxd-select-text oxd-select-text--active']");
    await natinalityCaret.click();

    const nationValue = page.locator("xpath=//span[text()='Indian']");
    await nationValue.scrollIntoViewIfNeeded();
    await nationValue.click();

    const validationfield = page.locator("xpath=//label[text()='Nationality']//parent::div//following-sibling::div//div[@class='oxd-select-wrapper']");
    //  await validationfield.screenshot({ path: 'D//Download//Abhi//playwright//Screenshot//abc.png' });
    await validationfield.screenshot({ path: 'C://tmp//abc.png' });

    await browser.close();








});