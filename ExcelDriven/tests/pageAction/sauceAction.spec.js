import { expect } from "allure-playwright";
import { sauceObjectClass } from "../pageObject/sauceObject.spec";
export class sauceActionClass extends sauceObjectClass {
    /**
     * 
     * @param {import('@playwright/test').Page;} page 
     */
    /**
  * 
  * @param {import('@playwright/test').Expect;} expect 
  */
    constructor(page) {
        super(page)
    }
    async loginMethod(usrnam, pswd) {
        await this.usernameField.fill(usrnam);
        await this.passwordField.fill(pswd);
        await this.loginbtn.click();
    }

    async validation(titl) {
        await expect(this.page).toHaveTitle(titl);
    }

}