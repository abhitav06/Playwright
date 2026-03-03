import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';

test('valid login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await expect(page.locator('#accountTable')).toBeVisible();
});

test('invalid login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invaliduser', 'wrongpassword');
    await expect(page.locator('.error')).toBeVisible();
});
