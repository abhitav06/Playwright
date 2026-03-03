import { test, expect } from '@playwright/test';

test('file Upload', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/FileUpload.html');
    await expect(page).toHaveTitle(/File input - Multi select/);

    const FileBtn = page.locator("xpath=//input[@type='file']");

    await FileBtn.setInputFiles('D:/Download/Abhi/TP/JD_QA_tester .pdf');

    // single upload file
    await page.locator("xpath=//button[@title='Upload selected files']").click();

    await page.waitForTimeout(3000);
    await page.locator("xpath=//button[@title='Clear selected files']").click();
    await page.waitForTimeout(3000);

    //Multiple File upload
    await FileBtn.setInputFiles(['D:/Download/Abhi/TP/JD_QA_tester .pdf', 'D:/Download/Abhi/invite.ics']);
    await page.waitForTimeout(3000);




});