const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const TesterBud = require('../../pages/testBudForm.page');

Given('I navigate to the page using url {string}', { timeout: 2 * 6000 }, async function (urlName) {
    this.testerbudPage = new TesterBud(this.page);
    await this.testerbudPage.gotoWebsite(urlName);
});

When('I select country of residence {string}', { timeout: 2 * 6000 }, async function (countryOfResidince) {
    await this.testerbudPage.selectCountryOfResidince(countryOfResidince);
});
Then('The selected value in country of residence dropdown is {string}', { timeout: 2 * 6000 }, async function (countryOfResidince1) {
    const selectOption = this.page.locator(this.testerbudPage.countryOfResidinceLocator);
    const selectedValue = await selectOption.inputValue();
    expect(selectedValue).to.equal(countryOfResidince1);
});

When('I select Title {string}', { timeout: 2 * 6000 }, async function (Titleoption) {
    await this.testerbudPage.selectTitle(Titleoption);
});
Then('The selected Title is {string}', { timeout: 2 * 6000 }, async function (Titleoption1) {
    const selectOptionT = this.page.locator(this.testerbudPage.TitleLocator);
    const selectedValue1 = await selectOptionT.inputValue();
    expect(selectedValue1).to.equal(Titleoption1);
});

When('I enter first name {string}', { timeout: 2 * 6000 }, async function (Fname) {
    await this.testerbudPage.FiilFirstName(Fname)
});
Then('The selected first name is {string}', { timeout: 2 * 6000 }, async function (Fname) {
    const actualvalue = await this.testerbudPage.firstNameVisible();
    expect(actualvalue).to.equal(Fname);
});

When('I enter last name {string}', { timeout: 2 * 6000 }, async function (Lname) {
    await this.testerbudPage.FiilLastName(Lname)
});
Then('The selected last name is {string}', { timeout: 2 * 6000 }, async function (Lname) {
    const actualvalue = await this.testerbudPage.lastNameVisible();
    expect(actualvalue).to.equal(Lname);
});

When('I enter date of birth {string}', { timeout: 2 * 6000 }, async function (DOB) {
    await this.testerbudPage.FillDOB(DOB)
});
Then('The selected date of birth is {string}', { timeout: 2 * 6000 }, async function (DOB) {
    const actualvalue = await this.testerbudPage.FillDOBVisible();
    expect(actualvalue).to.equal(DOB);
});

When('I enter date of joining {string}', { timeout: 2 * 6000 }, async function (DOJ) {
    await this.testerbudPage.FillDOJ(DOJ)
});
Then('The selected date of joining is {string}', { timeout: 2 * 6000 }, async function (DOJ) {
    const actualvalue = await this.testerbudPage.FillDOJVisible();
    expect(actualvalue).to.equal(DOJ);
});

When('I enter email address {string}', { timeout: 2 * 6000 }, async function (email) {
    await this.testerbudPage.FillEmail(email)
});
Then('The selected email address is {string}', { timeout: 2 * 6000 }, async function (email) {
    const actualvalue = await this.testerbudPage.FillEmailVisible();
    expect(actualvalue).to.equal(email);
});

When('I select phone country code {string}', { timeout: 2 * 6000 }, async function (phcode) {
    await this.testerbudPage.selectcountrycode(phcode);
});
Then('The selected phone country code is {string}', { timeout: 2 * 6000 }, async function (phcode) {
    const selectOption = this.page.locator(this.testerbudPage.phonecountrycode);
    const selectedValue = await selectOption.inputValue();
    expect(selectedValue).to.equal(phcode);
});

When('I enter phone number {string}', { timeout: 2 * 6000 }, async function (phnum) {
    await this.testerbudPage.FillPhone(phnum)
});
Then('The selected phone number is {string}', { timeout: 2 * 6000 }, async function (phnum) {
    const actualvalue = await this.testerbudPage.FillPhoneVisible();
    expect(actualvalue).to.equal(phnum);
});

When('I select communication method', { timeout: 2 * 6000 }, async function () {
    await this.testerbudPage.selectradio();
});
Then('The selected communication method is', { timeout: 2 * 6000 }, async function () {
    await this.testerbudPage.checkradioemailselected();
});