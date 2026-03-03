const { test, expect } = require('@playwright/test');
const { readExcel } = require('../utils/excelReader');


test.describe('excelDriven', () => {

    const tesdata = readExcel('../ExcelDriven/data/Demo.xlsx', 'Sheet1')
    // Ensure we have data
    if (tesdata.length === 0) {
        console.warn('⚠ No data found in Excel. Test will be skipped.');
        return;
    }
    //const tesdata = readExcel('../ExcelDriven/data/Demo.xlsx', 'Sheet1')

    for (const row of tesdata) {

        test(`excelReader_test ${row.username}`, async ({ page }) => {
            // open browser and redirected to url
            await page.goto('https://www.saucedemo.com/');

            //check the tile for confirmation
            await expect(page).toHaveTitle('Swag Labs');

            //find userfield and fill up
            const usernameField = page.locator("xpath=//input[@placeholder='Username']");
            await usernameField.fill(row.username);

            //Find PasswordField and fill up
            const passwordField = page.locator("xpath=//input[@data-test='password']");
            await passwordField.fill(row.password);

            //Find submit button and click
            const loginbtn = page.locator("xpath=//input[@class='submit-button btn_action']");
            await loginbtn.click();

        })
    }

})

