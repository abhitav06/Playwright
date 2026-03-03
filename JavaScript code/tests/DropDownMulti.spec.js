import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');

test(`MultiDropDown`, async ({ page }) => {

    const browser = await chromium.launch();
    //const page = (await browser).newPage();

    await page.goto(`https://testautomationpractice.blogspot.com/`);

    const countryDD = await page.locator("xpath=//label[text()='Country:']");
    await countryDD.selectOption('Japan');
    await countryDD.scrollIntoViewIfNeeded();

    //assertion

    const options = await page.locator('#country option');
    await expect(options).toHaveCount(10);

    //check value present
    const content = await page.locator('#country').textContent();
    await expect(content.includes('India')).toBeTruthy();

    //Multi select
    const colorsDD = await page.locator('#colors');
    await colorsDD.selectOption(['Red', 'Blue', 'Green']);





});