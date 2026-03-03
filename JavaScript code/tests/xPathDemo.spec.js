import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    // open browser and redirected to url
    await page.goto('https://www.saucedemo.com/');

    //check the tile for confirmation
    await expect(page).toHaveTitle('Swag Labs');

    //find userfield and fill up
    const usernameField = page.locator("xpath=//input[@placeholder='Username']");
    await usernameField.fill('standard_user');

    //Find PasswordField and fill up
    const passwordField = page.locator("xpath=//input[@data-test='password']");
    await passwordField.fill('secret_sauce');

    //Find submit button and click
    const loginbtn = page.locator("xpath=//input[@class='submit-button btn_action']");
    await loginbtn.click();

    //select product and click
    const backpackProduct = page.locator("xpath=//a[@id='item_4_title_link']");
    await backpackProduct.click();

    //click on addtocart , carticon and checkoutbtn
    const addToCartbtn = page.locator("xpath=//button[@id='add-to-cart']");
    await addToCartbtn.click();
    const cart_icon = page.locator("xpath=//div[@id='shopping_cart_container']");
    await cart_icon.click();
    const checkoutbtn = page.locator("xpath=//button[@id='checkout']");
    await checkoutbtn.click();

    //Fill the form,
    const firstNameField = page.locator("xpath=//input[@name='firstName']");
    await firstNameField.fill('Bond');
    const lastNameField = page.locator("xpath=//input[@name='firstName']//parent::div//following-sibling::div//input[@id='last-name']");
    await lastNameField.fill('James Bond');
    const postelCodeField = page.locator("xpath=//input[@name='firstName']//parent::div//following-sibling::div//following-sibling::div//input[@name='postalCode']");
    await postelCodeField.fill('007');
    //click on continue and finish button
    const continueCTA = page.locator("xpath=//input[@value='Continue']");
    await continueCTA.click();
    const finishCTA = page.locator("xpath=//*[@id='finish']");
    await finishCTA.click();












});