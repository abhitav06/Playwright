import { baseLibraryClass } from "../baseLibrary/baseLibrary.spec";


export class pageObjectClass extends baseLibraryClass {
    /**
    * @param {import('@playwright/test').Page } page 
    */


    constructor(page) {
        super(page)
        this.firstName = this.page.locator("xpath=//input[@name='username']");
        this.PassWord = this.page.locator("xpath=//input[@name='password']");
        this.submitBtn = this.page.locator("xpath=//button[@type='submit']");


    }

}