import { test, expect } from '@playwright/test';

test('homepage loads and navigation menu is present', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com');
    await expect(page.locator('form[name="login"]')).toBeVisible();
    await expect(page.locator('.header')).toBeVisible();
    await expect(page.locator('a:has-text("Solutions")')).toBeVisible();
    await expect(page.locator('a:has-text("About Us")')).toBeVisible();
    await expect(page.locator('a:has-text("Services")')).toBeVisible();
});
