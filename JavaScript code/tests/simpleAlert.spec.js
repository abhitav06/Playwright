import { test, expect } from '@playwright/test';

//const { chromium } = require('playwright');

test('simple Alert', async ({ page }) => {

    //const browser = await chromium.launch();
    // const page = await browser.newPage();

    // await page.goto('https://testautomationpractice.blogspot.com/');
    await page.goto('https://practice.expandtesting.com/js-dialogs');

    page.on('dialog', async (dialog) => {

        expect(dialog.type()).toContain('alert');
        //expect(dialog.message()).toContain('I am an alert box!');
        await page.waitForTimeout(2000);
        await dialog.accept();

    });

    //const AlertBtn = page.locator("xpath=//button[@id='alertBtn']");
    const AlertBtn = page.locator("xpath=//button[@id='js-alert']");
    await AlertBtn.scrollIntoViewIfNeeded();
    await AlertBtn.click();
    await page.waitForTimeout(2000);
    //const Alertmsg = page.locator("xpath=//p[text()='You pressed OK!']");
    const Alertmsg = page.locator("xpath=//p[@id='dialog-response']");
    const outputmsg = await Alertmsg.textContent();
    await expect(outputmsg).toEqual("OK");






});