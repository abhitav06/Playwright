import { test, expect, chromium } from '@playwright/test';
import { promises } from 'dns';

test('window PopUp', async ({ }) => {

    const browsers = await chromium.launch();
    const page = await browsers.newPage();

    await page.goto('https://demo.automationtesting.in/Windows.html');
    await expect(page).toHaveURL('https://demo.automationtesting.in/Windows.html');

    await page.waitForTimeout(1000);

    (await page).locator("xpath=(//ul[@class='nav nav-tabs nav-stacked']//a)[2]").click();

    await page.waitForTimeout(1000);

    const [newWindow] = await Promise.all([
        page.waitForEvent("popup"),
        await page.locator("xpath=//button[@onclick='newwindow()']").click()
    ]);

    await page.waitForTimeout(1000);

    await newWindow.locator("xpath=//a[@class='nav-link']//span[text()='Downloads']").click();
    await page.waitForTimeout(1000);
    const JSClick = await newWindow.locator("xpath=//p[text()='JavaScript']//following::a[text()='API Docs']")
    await JSClick.scrollIntoViewIfNeeded();
    await JSClick.click();


    await newWindow.close();
    await page.close();



});
