import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');


test('Dummy E-commerce', async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    page.goto('https://testerbud.com/practice-ecommerece-website');
    await expect(page).toHaveTitle(/Dummy E-commerce | TesterBud/);

    const LaptopProQty = page.locator("xpath=//div[contains(text(),'Laptop Pro')]//parent::div//input[@id='quantity-1']");
    await LaptopProQty.scrollIntoViewIfNeeded();
    await LaptopProQty.click();
    await expect(LaptopProQty).toHaveValue('1');
    console.info(`LaptopProQty is  ${LaptopProQty}`);
    await page.waitForTimeout(1000);
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    await expect(LaptopProQty).toHaveValue('3');
    console.info(`LaptopProQty is  ${LaptopProQty}`);
    await page.waitForTimeout(1000);

    const addtocart = page.locator("xpath=//div[contains(text(),'Laptop Pro')]//parent::div//button[text()='Add to Cart']");
    await addtocart.click()
    await page.waitForTimeout(1000);
    const CartCount = page.locator("xpath=//span[contains(@class,'middle badge')]");
    await expect(CartCount).toHaveText('3');
    await CartCount.click();
    await page.waitForTimeout(1000);

    const FirstCartDetails = page.locator("xpath=//div[text()='Your Cart']/..//following-sibling::div//*[text()='1200' and text()='3' and text()='Laptop Pro']");
    await expect(FirstCartDetails).toBeVisible();
    const closeCartBtn = page.locator("xpath=//button[@class='btn-close']").click();
    await page.waitForTimeout(1000);

    const search = page.locator("xpath=//input[@type='search']");
    await search.fill('wireless');
    await search.click();
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter');

    const mouse = page.locator("xpath=//div[text()='Wireless Mouse']//parent::div//input[@id='quantity-2']");
    await mouse.click();
    await page.waitForTimeout(1000);
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(1000);

    const addtocart2 = page.locator("xpath=//div[contains(text(),'Wireless Mouse')]//parent::div//button[text()='Add to Cart']");
    await addtocart2.click()
    await page.waitForTimeout(1000);
    const CartCount2 = page.locator("xpath=//span[contains(@class,'middle badge')]");
    await expect(CartCount2).toHaveText('2');
    await CartCount2.click();
    await page.waitForTimeout(1000);

    const secondCartDetails = page.locator("xpath=//div[text()='Your Cart']/..//following-sibling::div//*[text()='Wireless Mouse' and text()='25' and text()='2']");
    await expect(secondCartDetails).toBeVisible();
    const proceedCTA = page.locator("xpath=//button[@type='button' and contains(text(),'Proceed to Buy')]");
    await proceedCTA.click();
    await page.waitForTimeout(1000);

    const fullname = page.locator("xpath=//input[@name='name']")
    await fullname.fill('Abhi Tav');
    await page.waitForTimeout(1000);

    const street = page.locator("xpath=//input[@name='street']");
    await street.fill('street magnus');
    await page.waitForTimeout(1000);

    const city = page.locator("xpath=//input[@name='city']");
    await city.fill('Pune city');
    await page.waitForTimeout(1000);

    const state = page.locator("xpath=//input[@name='state']");
    await state.fill('Maharastra');
    await page.waitForTimeout(1000);

    const zip = page.locator("xpath=//input[@name='zip']");
    await zip.fill('411014');
    await page.waitForTimeout(1000);

    const saveandproceedBtn = page.locator("xpath=//button[text()='Save Address & Continue to Payment']");
    await saveandproceedBtn.click();
    await page.waitForTimeout(1000);

    const cardnumber = page.locator("xpath=//input[@name='cardNumber']");
    await cardnumber.fill('563456792');
    await page.waitForTimeout(1000);

    const expirydate = page.locator("xpath=//input[@name='expiryDate']");
    await expirydate.fill('11/28');
    await page.waitForTimeout(1000);

    const cvv = page.locator("xpath=//input[@name='cvv']");
    await cvv.fill('967');
    await page.waitForTimeout(1000);

    const buyNowBtn = page.locator("xpath=//button[text()='Buy Now']");
    await buyNowBtn.click();
    await page.waitForTimeout(1000);

    const suceesMsg = page.locator("xpath=//p[text()='Woohoo!! Successfully purchased']");
    await expect(suceesMsg).toBeVisible();
    await page.waitForTimeout(1000);

    console.info(`The Automation script run test passed ${suceesMsg} order placed`);

    await browser.close();


});