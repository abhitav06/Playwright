import { baseSauceClass } from "../baseLibrary/baseSauce.spec";

export class sauceObjectClass extends baseSauceClass {
    /**
     * 
     * @param {import ('@playwright/test').Page;} page 
     */

    constructor(page) {
        super(page);
        this.usernameField = page.locator("xpath=//input[@placeholder='Username']");
        this.passwordField = page.locator("xpath=//input[@data-test='password']");
        this.loginbtn = page.locator("xpath=//input[@class='submit-button btn_action']");


    }


}
