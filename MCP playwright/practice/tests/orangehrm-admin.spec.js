
import { test, expect } from '@playwright/test';

// This test logs in to OrangeHRM, navigates to the Admin tab, and captures screenshots.
test('OrangeHRM Admin login and Admin tab screenshot', async ({ page }) => {
    // Go to the login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Fill in username and password
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');

    // Click the login button
    await page.click('button[type="submit"]');

    // Capture screenshot after login
    await page.screenshot({ path: 'screenshot-after-login.png' });

    // Click on the Admin tab on the left
    await page.click('a.oxd-main-menu-item[href*="admin"]');

    // Capture screenshot after clicking Admin tab
    await page.screenshot({ path: 'screenshot-after-admin-tab.png' });

    // Close the page (browser will close after test)
});
