import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');  // Or 'firefox' or 'webkit'.

test('sample form automation', async ({ }) => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto('https://testerbud.com/practice-forms');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Practice and Learn Selenium Web Form Automation | TesterBud/);

    const countryOfResidence = page.locator("xpath=//label[text()='Country of Residence']//following-sibling::select");
    await countryOfResidence.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await countryOfResidence.selectOption({ value: 'India' });
    //await page.waitForTimeout(500);

    const title = page.locator("xpath=//label[text()='Title']//following-sibling::select");
    await title.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await title.selectOption({ value: 'Prof.' });
    //await page.waitForTimeout(500);

    const firstname = page.locator("xpath=//label[text()='First Name']//following-sibling::input");
    await firstname.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await firstname.fill('test');
    //await page.waitForTimeout(500);

    const lastname = page.locator("xpath=//label[text()='Last Name']//following-sibling::input");
    await lastname.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await lastname.fill('tester');
    //await page.waitForTimeout(500);


    const DOB = page.locator("xpath=//input[@placeholder='YYYY-MM-DD']");
    await DOB.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await DOB.fill('2010-01-11');
    //await page.waitForTimeout(500);


    const DOJ = page.locator("xpath=//input[@placeholder='dd/mm/yyyy']");
    await DOJ.scrollIntoViewIfNeeded();
    await DOJ.click();
    //await page.waitForTimeout(1000);
    await DOJ.fill('11/01/1996');
    //await page.waitForTimeout(500);


    const email = page.locator("xpath=//label[text()='Email Address']//following-sibling::input");
    await email.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await email.fill('dvthakur919@gmail.com');
    //await page.waitForTimeout(500);

    const phNumCode = page.locator("xpath=//label[text()='Phone Number']//following-sibling::div//select");
    await phNumCode.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await phNumCode.selectOption({ value: '+91' });
    //await page.waitForTimeout(500);

    const phNumValue = page.locator("xpath=//input[@type='tel']");
    await phNumValue.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await phNumValue.fill('abcdefghij');
    //await page.waitForTimeout(500);

    const phoneRadio = page.locator("xpath=//label[text()='Phone']//preceding-sibling::input");
    await phoneRadio.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await phoneRadio.click();
    //await page.waitForTimeout(500);

    const submitBtn = page.locator("xpath=//button[text()='Submit']");
    await submitBtn.scrollIntoViewIfNeeded();
    //await page.waitForTimeout(1000);
    await submitBtn.click();
    //await page.waitForTimeout(500);

    const success = page.locator("xpath=//div[text()='Details Successfully Added!']");
    await expect(success).toBeVisible();

    //await page.waitForTimeout(2000);
    await browser.close();

});