import { test, expect } from '@playwright/test';
import { promises } from 'dns';

test("The flipkart scenario", async ({ page, context }) => {

    await page.goto('https://www.myntra.com/');

    await expect(page).toHaveTitle(/Online Shopping for Women, Men, Kids Fashion & Lifestyle - Myntra/);
    await page.waitForTimeout(1000);
    const profile = await page.locator('.desktop-userIconsContainer');
    await profile.hover();
    await page.waitForTimeout(1000);

    await page.locator("xpath=//a[contains(@href,'login')]").click();
    await expect(page).toHaveURL('https://www.myntra.com/login?referer=https%3A%2F%2Fwww.myntra.com%2F');

    const Mobtextbox = page.locator("xpath=//input[@type='tel']")
    await Mobtextbox.fill('8459869546');

    await page.locator("xpath=//input[@type='checkbox']").check();
    const ischeckbox = await page.locator("xpath=//input[@type='checkbox']").isChecked();
    expect(ischeckbox).toBeTruthy();

    //await page.waitForTimeout(1000);
    //await page.locator('.submitBottomOption').click();

    await page.waitForTimeout(1000);
    await page.locator("xpath=//div[text()='MEN']").click();

    await page.locator("xpath=//a[text()='Rings & Wristwear']").click();

    await page.waitForTimeout(1000);
    const earrings = await page.locator("xpath=//label[text()='Earrings']").click();
    const isbox = await page.locator("xpath=//label[text()='Earrings']//input").isChecked();
    await expect(page.locator("xpath=//label[text()='Earrings']")).toBeChecked();

    const product = await page.locator("xpath=//div[@class='product-productMetaInfo']//*[text()='Men Set Of 8 Studs Earrings']");
    await product.scrollIntoViewIfNeeded();

    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        await page.locator("xpath=//div[@class='product-productMetaInfo']//*[text()='Men Set Of 8 Studs Earrings']").click()
    ]);

    await newPage.waitForLoadState();
    await expect(newPage).toHaveTitle(/Buy Yellow Chimes Men Set Of 8 Artificial Stones Studded Contemporary Studs Earrings  - Earrings for Men 34724183 | Myntra/);

    await newPage.locator("xpath=//div[text()='ADD TO BAG']").click();
    await newPage.waitForTimeout(1000);
    await newPage.locator("xpath=//a[@href='/checkout/cart']").click();
    await newPage.waitForTimeout(1000);
    await newPage.locator("xpath=//div[text()='PLACE ORDER']").click();







})