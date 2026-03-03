import { objectOrangeHRMClass } from "../pageObject/objectOrangeHRM.spec";
export class actionOrangeHRMClass extends objectOrangeHRMClass {
    /**
     * @param {import('@playwright/test').Expect;} expect 
     * @param {import('@playwright/test').Page;} page 
     */
    constructor(page) {
        super(page)
    }

    async login(user, pass) {
        await this.userfield.fill(user)
        await this.passfield.fill(pass)
        await this.submitBtn.click()
    }

    async fillUpDetails(Fname, Lname, expDate) {
        await this.myinfoCTA.click()
        await this.firstName.click()
        await this.firstName.fill(Fname)
        await this.lastName.click()
        await this.lastName.fill(Lname)
        await this.LicenseExp.fill(expDate)
    }

    async selectDetails(DOB) {
        await this.Nationality.click()
        await this.Bahamian.click()
        await this.MaritalStatus.click()
        await this.married.click()
        await this.DateofBirth.fill(DOB)
        await this.Gender.click()
        await this.Add.click()
    }

    async deleteFile() {
        await this.save.click()
        await this.checkbox.check()
        await this.deleteSelected.click()
        await this.cnfDelete.click()

    }


}