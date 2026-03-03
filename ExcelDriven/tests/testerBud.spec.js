const { test, expect } = require('@playwright/test');
const { readExcel } = require('../utils/excelReader');

const testData = readExcel('./data/testData.xlsx', 'Sheet3');

test.describe('Excel Data Driven Test - testers bud ecommerce', () => {

    if (!testData || testData.length === 0) {
        test.skip('No data found in Excel sheet');
    }

    testData.forEach((row, index) => {

        test(`ecommerce test ${index + 1} - ${row.username}`, async ({ page }) => {

            await page.goto(row.url);

            const laptopProtext = page.locator("xpath=//div[text()='Laptop Pro']//following-sibling::div//input[@type='number']");
            await laptopProtext.scrollIntoViewIfNeeded();
            var strLaptop = row.LaptopPro.toString();
            await laptopProtext.fill(strLaptop);
            await page.waitForTimeout(500);

            const addToCartLaptop = page.locator("xpath=//div[text()='Laptop Pro']//following-sibling::div//button[text()='Add to Cart']");
            await addToCartLaptop.scrollIntoViewIfNeeded();
            await addToCartLaptop.click();
            await page.waitForTimeout(500);

            const wirelessmouseText = page.locator("xpath=//div[text()='Wireless Mouse']//following-sibling::div//input[@type='number']");
            var wirelessMouseStr = row.WirelessMouse.toString();
            await wirelessmouseText.fill(wirelessMouseStr);
            await page.waitForTimeout(500);

            const addToCartWirelessMouse = page.locator("xpath=//div[text()='Wireless Mouse']//following-sibling::div//button[text()='Add to Cart']");
            await addToCartWirelessMouse.click();
            await page.waitForTimeout(500);

            const cartButton = page.locator("xpath=//button[@class='position-relative btn btn-outline-light']");
            await cartButton.click();
            await page.waitForTimeout(500);

            const proceedToBuyButton = page.locator("xpath=//button[text()='Proceed to Buy']");
            await proceedToBuyButton.click();
            await page.waitForTimeout(500);

            const fullName = page.locator("xpath=//input[@name='name']");
            await fullName.fill(row.FullName);
            await page.waitForTimeout(500);

            const streetAddress = page.locator("xpath=//input[@name='street']");
            await streetAddress.fill(row.StreetAddress);
            await page.waitForTimeout(500);

            const cityDetail = page.locator("xpath=//input[@name='city']");
            await cityDetail.fill(row.City);
            await page.waitForTimeout(500);


            const stateDetail = page.locator("xpath=//input[@name='state']");
            await stateDetail.fill(row.State);
            await page.waitForTimeout(500);

            const zipDetail = page.locator("xpath=//input[@name='zip']");
            var zipStr = row.ZipCode.toString();
            await zipDetail.fill(zipStr);
            await page.waitForTimeout(500);

            const savepaymentButton = page.locator("xpath=//button[text()='Save Address & Continue to Payment']");
            await savepaymentButton.click();
            await page.waitForTimeout(500);

            const cardNumber = page.locator("xpath=//input[@name='cardNumber']");
            var cardstr = row.CardNumber.toString();
            await cardNumber.fill(cardstr);
            await page.waitForTimeout(500);

            const expiryDate = page.locator("xpath=//input[@name='expiryDate']");
            var expDateStr = row.expiryDate.toString();
            await expiryDate.fill(expDateStr);
            await page.waitForTimeout(500);

            const cvvValue = page.locator("xpath=//input[@name='cvv']");
            var cvvstr = row.Cvalue.toString();
            await cvvValue.fill(cvvstr);
            await page.waitForTimeout(500);

            const buyNowBtn = page.locator("xpath=//button[text()='Buy Now']");
            await buyNowBtn.click();
            await page.waitForTimeout(500);

            const successpurchase = page.locator("xpath=//p[text()='Woohoo!! Successfully purchased']");
            await expect(successpurchase).toHaveText('Woohoo!! Successfully purchased');
            await page.waitForTimeout(500);

            const DoneBtn = page.locator("xpath=//button[text()='Done']");
            await DoneBtn.click();
            await page.waitForTimeout(500);

            await expect(page).toHaveTitle('TesterBud - Best Demo Website for Automation Testing | Practice & Learn');
            await page.waitForTimeout(500);

        });

    });
});