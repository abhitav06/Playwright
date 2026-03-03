import { baseOrangeHRMClass } from "../baseLibrary/baseOrangeHRM.spec";
export class objectOrangeHRMClass extends baseOrangeHRMClass {
    /**
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        super(page)

        this.userfield = this.page.locator("xpath=//input[@name='username']")
        this.passfield = this.page.locator("xpath=//input[@name='password']")
        this.submitBtn = this.page.locator("xpath=//button[@type='submit']")

        this.myinfoCTA = this.page.locator("xpath=//span[text()='My Info']")
        this.firstName = this.page.locator("xpath=//input[@name='firstName']")
        this.lastName = this.page.locator("xpath=//input[@name='lastName']")

        this.LicenseExp = this.page.locator("xpath=//label[text()='License Expiry Date']/..//following-sibling::div//input")
        this.Nationality = this.page.locator("xpath=//label[text()='Nationality']/..//following-sibling::div")
        this.Bahamian = this.page.locator("xpath=//span[text()='Bahamian']")
        this.MaritalStatus = this.page.locator("xpath=//label[text()='Marital Status']/..//following-sibling::div")
        this.married = this.page.locator("xpath=//span[text()='Married']")
        this.DateofBirth = this.page.locator("xpath=//label[text()='Date of Birth']/..//following-sibling::div//input")

        this.Gender = this.page.locator("xpath=//label[text()='Female']")
        this.Add = this.page.locator("xpath=//*[text()=' Add ']//i")


        this.save = this.page.locator("xpath=(//button[@type='submit'])[3]")
        this.checkbox = this.page.locator("xpath=//input[@type='checkbox']").nth(1)
        this.deleteSelected = this.page.locator("xpath=//*[text()=' Delete Selected ']")
        this.cnfDelete = this.page.locator("xpath=//*[text()=' Yes, Delete ']")
        this.uploadPNG = this.page.locator("xpath=//*[text()='18112023130441.png']")



    }
}   