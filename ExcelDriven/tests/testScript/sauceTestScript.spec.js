import { test, expect } from '@playwright/test';
import { sauceActionClass } from '../pageAction/sauceAction.spec';
import { readExcel } from '../../utils/excelReader.js';

test.describe('excelDriven', () => {

    const tesdata = readExcel('../ExcelDriven/data/Demo.xlsx', 'Sheet1')
    // Ensure we have data
    if (tesdata.length === 0) {
        console.warn('⚠ No data found in Excel. Test will be skipped.');
        return;
    }
    //const tesdata = readExcel('../ExcelDriven/data/Demo.xlsx', 'Sheet1')

    for (const row of tesdata) {

        test(`excelReader_test with ${row.username}`, async ({ page }) => {
            const ActionRef = new sauceActionClass(page);
            await ActionRef.openBrowser(row.url);
            await ActionRef.loginMethod(row.username, row.password);
            await ActionRef.validation(row.title);

        })
    }

});