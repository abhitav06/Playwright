import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');

test('Auto suggest DropDown', async ({ page }) => {

    const browser = await chromium.launch();
    //const page = await browser.newPage();

    await page.goto('https://www.redbus.in/');
    await page.locator("xpath=//div[text()='From']").click();
    await page.locator("xpath=//input[@id='srcDest']").fill('pune');
    await page.waitForTimeout(2000);

    const fromOptions = await page.$$("xpath=//div[@class='listHeader___90a8b7']");

    for (let i of fromOptions) {

        const value = await i.textContent();
        console.info(value);

        if (value == 'Swargate, Pune') {
            await i.click();
        }

    }








});