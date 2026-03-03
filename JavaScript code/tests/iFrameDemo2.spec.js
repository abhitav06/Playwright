import { test, expect } from '@playwright/test';

test("iFrame Demo", async ({ page }) => {

    await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/");

    await page.locator("#iFrame").click();

    await page.waitForTimeout(2000);

    const newframe = await page.frameLocator("xpath=//iframe[@class=' lazyloaded']");

    await newframe.locator("xpath=//span[@id='current_filter']").click()

    await page.pause();



});