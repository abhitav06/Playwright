import { test, expect } from '@playwright/test';

// Update the file path below if needed
const filePath = 'D:/Download/Abhi/TP/JD_QA_tester .pdf';

test('Upload attachment in OrangeHRM My Info', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // 2. Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // 3. Click on My Info
    await page.getByRole('link', { name: 'My Info' }).click();

    // 4. Scroll to Attachments section and click Add
    await page.getByRole('button', { name: /Add/ }).click();

    // 5. Upload the file and save
    const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.getByText('Browse').click()
    ]);
    await fileChooser.setFiles(filePath);
    await page.getByRole('button', { name: 'Save' }).click();

    // 6. Verify the file is listed
    await expect(page.locator('text=JD_QA_tester .pdf')).toBeVisible();
});
