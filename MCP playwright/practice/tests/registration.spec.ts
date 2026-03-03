import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

test('successful registration', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    const timestamp = Date.now();
    await registrationPage.register({
        firstName: 'Test',
        lastName: 'User',
        address: '123 Test St',
        city: 'Testville',
        state: 'CA',
        zipCode: '12345',
        phone: '555-123-4567',
        ssn: '123-45-6789',
        username: `testuser_${timestamp}`,
        password: 'Password123',
    });
    await expect(page.locator('h1')).toContainText('Welcome');
});

test('registration with existing username', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    await registrationPage.register({
        firstName: 'Test',
        lastName: 'User',
        address: '123 Test St',
        city: 'Testville',
        state: 'CA',
        zipCode: '12345',
        phone: '555-123-4567',
        ssn: '123-45-6789',
        username: 'john', // existing username
        password: 'Password123',
    });
    await expect(page.locator('.error')).toBeVisible();
});
