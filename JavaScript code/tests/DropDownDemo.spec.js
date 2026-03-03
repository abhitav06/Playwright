import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');

test('DromDown', async ({ page }) => {

    const browser = await chromium.launch();
    //const page = await browser.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const userfield = page.locator("xpath=//label[text()='Username']//parent::div//following-sibling::div//input[contains(@name,'username')]");
    await userfield.fill('Admin');
    //await page.waitForTimeout(1000);

    const passwordField = page.locator("xpath=//label[text()='Password']//parent::div//following-sibling::div//input[contains(@type,'password')]");
    await passwordField.fill('admin123');
    //await page.waitForTimeout(1000);
    const loginbtn = page.locator("xpath=//button[@type='submit']");
    await loginbtn.click();
    //await page.waitForTimeout(1000);
    const myInfo = page.locator("xpath=//span[text()='My Info']");
    await myInfo.click();
    //await page.waitForTimeout(1000);

    const countyDrop = page.locator("xpath=//label[text()='Nationality']//parent::div//following-sibling::div");
    await countyDrop.click();
    //await page.waitForTimeout(1000);

    const indiaValue = page.locator("xpath=//span[text()='Brazilian']");
    await indiaValue.scrollIntoViewIfNeeded();
    await indiaValue.click();
    //await page.waitForTimeout(1000);

    const Marital_status = page.locator("xpath=//label[contains(text(),'Marital Status')]/..//following-sibling::div");
    await Marital_status.click();
    //await page.waitForTimeout(1000);
    const selectStatus = page.locator("xpath=//span[text()='Married']");
    await selectStatus.scrollIntoViewIfNeeded();
    await selectStatus.click();

    //await page.waitForTimeout(1000);;

    const Maincheckbox = page.locator("xpath=//div[text()='File Name']//parent::div//span[contains(@class,'checkbox')]");
    await Maincheckbox.scrollIntoViewIfNeeded();
    await Maincheckbox.click();
    const CValue = await Maincheckbox.isEnabled();
    await expect(CValue).toBe(true);

    //await browser.close();
});