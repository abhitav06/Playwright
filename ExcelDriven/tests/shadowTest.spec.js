const { test, expect } = require('@playwright/test');
const { readExcel } = require('../utils/excelReader');

test.describe('Excel Data Driven Test', () => {


    const testData = readExcel('./data/testData.xlsx', 'Sheet1');

    // Ensure we have data
    if (testData.length === 0) {
        console.warn('⚠ No data found in Excel. Test will be skipped.');
        return;
    }

    for (const row of testData) {

        test('shadow DOM test', async ({ page }) => {
            //const browser = await chromium.launch();
            //const page = await browser.newPage();

            await page.goto(row.url);

            const shadowEl = page.locator("paper-icon-button[icon='shopping-cart']");

            await shadowEl.click();

            await page.waitForTimeout(2000);

            const shopelement = page.locator("a[aria-label='SHOP Home']");
            await shopelement.click();

            await page.waitForTimeout(2000);

            const mensWear = page.locator("shop-tab a[href='/list/mens_outerwear']");
            await mensWear.click();

            await page.waitForTimeout(2000);

            const shopItem = page.locator("shop-list-item");

            const firstItem = shopItem.locator('div.title:has-text("Men\'s Tech Shell Full-Zip")');
            await firstItem.click();
            await page.waitForTimeout(2000);

            const sizeDropDown = page.locator("select[id='sizeSelect']");
            //await sizeDropDown.click();
            await sizeDropDown.selectOption(row.dropdownsize);
            await page.waitForTimeout(2000);

            //const quantitySelect = page.locator("select[id='quantitySelect']");
            await quantitySelect.click();
            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('Enter');
            //await quantitySelect.selectText(row.quantityValue);
            await page.waitForTimeout(2000);


            const addtocart = page.locator("button[aria-label='Add this item to cart']");
            await addtocart.click();
            await page.waitForTimeout(2000);

            const viewCartAnchor = page.locator("a[id='viewCartAnchor']");
            await viewCartAnchor.click();
            await page.waitForTimeout(2000);

            //const subTotal = page.locator("span[class='subtotal']");



            //await browser.close();

        });


    }
});