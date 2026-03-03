import { pageActionDummyClass } from "../pageAction/pageActionDummy.spec";
import { test } from '@playwright/test';


test('DummyLogin', async ({ page }) => {

    const pageActionRef = new pageActionDummyClass(page);

    await pageActionRef.launcBrowser('https://practicetestautomation.com/practice-test-login/');
    await pageActionRef.loginAction('student', 'Password123')



});