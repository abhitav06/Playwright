import { test } from '@playwright/test';
import { pageActionClass } from "../pageAction/pageAction.spec";


test('OrageHRM loginTest', async ({ page }) => {

    const pageActionRef = new pageActionClass(page);

    await pageActionRef.launcBrowser('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await pageActionRef.Login('Admin', 'admin123');


});