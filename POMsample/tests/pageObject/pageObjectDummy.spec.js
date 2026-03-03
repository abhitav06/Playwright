import { baseLibraryDummyClass } from "../baseLibrary/baseLibraryDummy.spec";

export class pageObjectDummyClass extends baseLibraryDummyClass {

    /**
    * @param {import('@playwright/test').Page } page
    */

    constructor(page) {
        super(page)
        this.usernameP = this.page.locator("xpath=//input[@id='username']");
        this.passwordP = this.page.locator("xpath=//input[@id='password']");
        this.submitBtn = this.page.locator("xpath=//button[@id='submit']");

    }
}