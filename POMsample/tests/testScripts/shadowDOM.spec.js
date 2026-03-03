import { test, expect, chromium } from '@playwright/test';
import { ActionShadowDomClass } from '../pageAction/shadowDomAction.spec';

test('shadowDOM Test', async ({ page }) => {

    const ActionRef = new ActionShadowDomClass(page);

    await ActionRef.launchBrowser('https://shop.polymer-project.org/');
    await ActionRef.actionMethod();
    await page.waitForTimeout(1000);
    await ActionRef.selectMethod("XS", "2");
    await ActionRef.addtocartMethod();
    await page.waitForTimeout(1000);
    await ActionRef.checkoutPageConfirm("$100.40");
    await page.waitForTimeout(1000);
    await ActionRef.AccountInfo("kjhsdkf@gmail.com", "9087876669");
    await page.waitForTimeout(1000);
    await ActionRef.shipAddress("sathe vasti, dhanori road, vimangar", "Pune", "Bihar", "411014", "CA");
    await page.waitForTimeout(1000);
    await ActionRef.cardDetails("john the Johnarth", "6547 435432 353", "976");

    await ActionRef.closeBrowserMethod();







});
