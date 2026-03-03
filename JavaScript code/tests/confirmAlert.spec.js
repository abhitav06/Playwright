import { test, expect } from '@playwright/test';

test("confirm alert with ok and cancel", async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/js-dialogs");

    await expect(page).toHaveTitle(/Javascript Dialogs page for Automation Testing Practice/);


    page.on("dialog", async (dialog) => {
        expect(dialog.type()).toContain("confirm");
        expect(dialog.message()).toContain("I am a Js Confirm");
        await page.waitForTimeout(2000);
        //await dialog.accept();
        await dialog.dismiss();
    });

    const confirm = await page.locator("xpath=//button[@onclick='jsConfirm()']");
    await confirm.scrollIntoViewIfNeeded();
    await confirm.click();
    await page.waitForTimeout(2000);
    //const output = page.locator("xpath=//p[@id='dialog-response']");
    //const outputText = await output.textContent();
    //await expect(outputText).toEqual("Ok");
    const outputcancel = page.locator("xpath=//p[@id='dialog-response']");
    const outputTextcancel = await outputcancel.textContent();
    await expect(outputTextcancel).toEqual("Cancel");


});