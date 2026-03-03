import { test, expect } from '@playwright/test';

test("Promt Alert", async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/js-dialogs");

    await expect(page).toHaveTitle(/Javascript Dialogs page for Automation Testing Practice/);


    page.on("dialog", async (dialog) => {
        expect(dialog.type()).toContain("prompt");
        expect(dialog.message()).toContain("I am a Js prompt");
        await page.waitForTimeout(2000);
        await dialog.accept('test');
    });

    const confirm = await page.locator("xpath=//button[@onclick='jsPrompt()']");
    await confirm.scrollIntoViewIfNeeded();
    await confirm.click();
    await page.waitForTimeout(2000);
    const output = page.locator("xpath=//p[@id='dialog-response']");
    const outputText = await output.textContent();
    await expect(outputText).toEqual("test");


});