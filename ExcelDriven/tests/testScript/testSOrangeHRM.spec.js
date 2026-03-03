import { actionOrangeHRMClass } from "../pageAction/actionOrangeHRM.spec";
import { objectOrangeHRMClass } from "../pageObject/objectOrangeHRM.spec";
import { test, expect } from '@playwright/test';
import { readExcel } from "../../utils/excelReader";



test.describe('excelDrivenHRM', () => {

    const tesdata = readExcel('../ExcelDriven/data/testData.xlsx', 'Sheet2');

    for (const row of tesdata) {

        test('orangeHRmwithExcel', async ({ page }) => {

            const ActionRef = new actionOrangeHRMClass(page);
            await ActionRef.browserOpen(row.url)
            await expect(page).toHaveTitle('OrangeHRM');

            await ActionRef.login(row.username, row.password)
            await expect(page).toHaveTitle('OrangeHRM');

            await ActionRef.fillUpDetails(row.firstName, row.lastName, row.LicenseExp)

            await ActionRef.selectDetails(row.DateofBirth)

            // Upload the file and save
            const [fileChooser] = await Promise.all([
                page.waitForEvent('filechooser'),
                page.getByText('Browse').click()
            ]);
            await fileChooser.setFiles(row.Path);

            await ActionRef.deleteFile()






        })

    }

});








