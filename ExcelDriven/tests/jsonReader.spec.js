import { test, expect } from '@playwright/test';
import { ModuleData } from '../data/jsonData.json'



test('has title1', async ({ page }) => {

    // opening the browser and redirected
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //verify we are on same page
    await expect(page).toHaveTitle('OrangeHRM');

    // fill up the username field
    const usernameField = page.getByRole('textbox', { name: 'username' });
    await usernameField.fill(ModuleData.username);

    // fill up the passeord field
    const passwordField = page.getByRole('textbox', { name: 'password' });
    await passwordField.fill(ModuleData.password);

    // clicking on button
    const loginbtn = page.getByRole('button', { type: 'submit' });
    await loginbtn.click();

    await expect(page).toHaveTitle('OrangeHRM');

})



