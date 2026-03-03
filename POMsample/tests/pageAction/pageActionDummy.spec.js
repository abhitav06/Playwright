import { pageObjectDummyClass } from "../pageObject/pageObjectDummy.spec";

export class pageActionDummyClass extends pageObjectDummyClass {
    /**
    * @param {import('@playwright/test').Page } page
    */

    constructor(page) {
        super(page)
    }

    async loginAction(user, pass) {
        await this.usernameP.fill(user);
        await this.passwordP.fill(pass);
        await this.submitBtn.click();


    }




}