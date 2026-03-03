import { baseLibraryClass } from "../baseLibrary/baseLibrary.spec";
import { pageObjectClass } from "../pageObject/pageObject.spec";

export class pageActionClass extends pageObjectClass {
    /**
    * @param {import('@playwright/test').Page } page
    */

    constructor(page) {
        super(page);
    }

    async Login(usr, psw) {

        await this.firstName.fill(usr);
        await this.PassWord.fill(psw);
        await this.submitBtn.click();
    }



}