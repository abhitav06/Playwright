
const { expect } = require('chai');

class TesterBud {
    constructor(page) {
        this.page = page;
        this.countryOfResidinceLocator = "xpath=//label[text()='Country of Residence']//following-sibling::select"
        this.TitleLocator = "xpath=//label[text()='Title']//following-sibling::select"
        this.fieldFirstName = "xpath=//label[text()='First Name']//following-sibling::input"
        this.fieldlastName = "xpath=//label[text()='Last Name']//following-sibling::input"
        this.DOBfield = "xpath=//input[@placeholder='YYYY-MM-DD']"
        this.DOJfield = "xpath=//input[@placeholder='dd/mm/yyyy']"
        this.Emailfield = "xpath=//input[@type='email']"
        this.phonecountrycode = "xpath=//label[text()='Phone Number']//following-sibling::div//select"
        this.phoneNofield = "xpath=//input[@type='tel']"
        this.rdoBtEmail = "xpath=//input[@value='email']"
        this.submitcta = "xpath=//button[@type='submit']"

    }

    async gotoWebsite(url) {
        await this.page.goto(url);
    }

    async selectCountryOfResidince(countryOfResidince) {
        const selectOption = this.page.locator(this.countryOfResidinceLocator);
        await selectOption.selectOption(countryOfResidince);
        return await selectOption.inputValue();
    }
    /* async getSelectedCountry() {
        const selectOption = this.page.locator(this.countryOfResidinceLocator);
        return await selectOption.inputValue();
    } */

    async selectTitle(Titleoption) {
        const selectOptionT = this.page.locator(this.TitleLocator);
        await selectOptionT.selectOption(Titleoption);
        return await selectOptionT.inputValue();
    }

    async FiilFirstName(Fname) {
        await this.page.fill(this.fieldFirstName, Fname);
    }
    async firstNameVisible() {
        const input = this.page.locator(this.fieldFirstName);
        return await input.inputValue();
    }

    async FiilLastName(Lname) {
        await this.page.fill(this.fieldlastName, Lname);
    }
    async lastNameVisible() {
        const input = this.page.locator(this.fieldlastName);
        return await input.inputValue();
    }

    async FillDOB(DOB) {
        await this.page.fill(this.DOBfield, DOB)
    }
    async FillDOBVisible() {
        const input = this.page.locator(this.DOBfield);
        return await input.inputValue();
    }

    async FillDOJ(DOJ) {
        await this.page.fill(this.DOJfield, DOJ)
    }
    async FillDOJVisible() {
        const input = this.page.locator(this.DOJfield);
        return await input.inputValue();
    }

    async FillEmail(email) {
        await this.page.fill(this.Emailfield, email)
    }
    async FillEmailVisible() {
        const input = this.page.locator(this.Emailfield);
        return await input.inputValue();
    }

    async selectcountrycode(phcode) {
        const countrycode = this.page.locator(this.phonecountrycode);
        await countrycode.selectOption(phcode);
        return await countrycode.inputValue();
    }

    async FillPhone(phnum) {
        await this.page.fill(this.phoneNofield, phnum)
    }
    async FillPhoneVisible() {
        const input = this.page.locator(this.phoneNofield);
        return await input.inputValue();
    }

    async selectradio() {
        const radio = this.page.locator(this.rdoBtEmail)
        await radio.click()
    }

    async checkradioemailselected() {
        await this.page.waitForTimeout(2000);
        const isSelected = await this.page.locator(this.rdoBtEmail).isChecked();
        expect(isSelected).to.be.true;
    }




}

module.exports = TesterBud;