import { test, expect } from '@playwright/test';

test('radioButton&checkbox', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const titleOrageHRM = await expect(page).toHaveTitle('OrangeHRM');


    const userfield = page.locator("xpath=//label[text()='Password']//ancestor::div//preceding-sibling::div//input[contains(@name,'user')]");
    await userfield.fill('admin');

    const passwordField = page.locator("xpath=//P[text()='Username : Admin']/..//ancestor::div//following-sibling::div//input[@type='password']");
    await passwordField.fill('admin123');

    const loginbtn = page.locator("xpath=//button[@type='submit']");
    await loginbtn.click();

    const myInfo = page.locator("xpath=//span[text()='My Info']");
    await myInfo.click();

    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(3000);
    const RadioBtn = page.locator("xpath=//label[text()='Female']//span[contains(@class,'radio')]");
    await RadioBtn.click();
    const RadioBtnValue = await RadioBtn.isChecked();
    console.info(`Female Radio button value is: ${RadioBtnValue}`);
    await expect(RadioBtnValue).toBe(true);

    const FemaleRadioBtn = page.locator("xpath=//label[text()='Female']");
    await FemaleRadioBtn.screenshot({ path: 'C://tmp//abc.png' });

    //checkbox
    await page.mouse.wheel(0, 500);
    //await page.waitForTimeout(3000);

    const checkbox = page.locator("xpath=//div[@role='columnheader']//parent::div//following-sibling::div//span[contains(@class,'checkbox')]");
    await checkbox.scrollIntoViewIfNeeded();
    await checkbox.click();





















});