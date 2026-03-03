import { test, expect } from '@playwright/test';
import { sauceLogin } from '../sauceLogin';

test('saucelogin Test', async ({ page }) => {

    const saucedemo = new sauceLogin(page);

    await saucedemo.gotoMethod();

    await saucedemo.loginScene('standard_user', 'secret_sauce');





});