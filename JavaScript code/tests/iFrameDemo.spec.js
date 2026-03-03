import { test, expect } from '@playwright/test';

test("iFrame Demo", async ({ page }) => {
    await page.goto("https://vinothqaacademy.com/iframe/");

    await expect(page).toHaveTitle(/Demo Site – iFrames – Vinoth Tech Solutions/);

    const parentFrame = page.locator("xpath=//iframe[@name='employeetable']");
    const childFrame = await parentFrame.contentFrame();

    const AddBtn = childFrame.locator("xpath=//button[@id='addBtn']").click();



    page.on("dialog", async (dialog) => {
        //expect(dialog.type()).toContain("Alert");
        expect(dialog.message()).toContain("Please fill out all fields");
        // await page.waitForTimeout(2000);
        await dialog.accept();
        //await dialog.dismiss();
    });

    const confirm = await page.locator("xpath=//button[@id='addBtn']");
    await page.waitForTimeout(2000);

    const homeCTA = page.locator("xpath=(//div[@class='header_main_menu_wrapper clearfix']//a[contains(@href,home)])[1]");
    await homeCTA.click();








});