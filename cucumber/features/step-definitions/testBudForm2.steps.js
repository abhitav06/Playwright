const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const TesterBud = require('../../pages/testBudForm2.page');

Given('zI navigate to the page using url {string}', { timeout: 2 * 6000 }, async function (urlName) {
    this.testerbudPage = new TesterBud(this.page);
    await this.testerbudPage.gotoWebsite(urlName);
});

When('zI select country of residence {string}', { timeout: 2 * 6000 }, async function (countryOfResidince) {
    await this.testerbudPage.selectCountryOfResidince(countryOfResidince);
});

Then('zThe value in country of residence dropdown is {string}', { timeout: 2 * 6000 }, async function (countryOfResidince) {
    await this.testerbudPage.valueInCountryOfResidence(countryOfResidince);
});

When('zI select phone country code {string}', { timeout: 2 * 6000 }, async function (phonecountryvalue) {
    await this.testerbudPage.selectphonecountrycode(phonecountryvalue);
});

Then('zThe value in title dropdown is {string}', { timeout: 2 * 6000 }, async function (title) {
    await this.testerbudPage.verifyTitledropdownValue(title);
});

When('zI select title {string}', { timeout: 2 * 6000 }, async function (title) {
    await this.testerbudPage.selectTitle(title);
});

When('zI select radio email', { timeout: 2 * 6000 }, async function () {
    await this.testerbudPage.selectradioemail();
});

Then('zradio email is selected', { timeout: 2 * 6000 }, async function () {
    await this.testerbudPage.checkradioemailselected();
});

When('zI enter first name {string}', { timeout: 2 * 6000 }, async function (firstname) {
    await this.testerbudPage.enterfirstname(firstname);
});

Then('zThe value in first name field is {string}', { timeout: 2 * 6000 }, async function (firstname) {
    await this.testerbudPage.verifyValueinfirstname(firstname);
});

Then('zThe value in last name field is {string}', { timeout: 2 * 6000 }, async function (lastname) {
    await this.testerbudPage.verifylastnamevalue(lastname);
});

Then('zThe value in DOB field is {string}', { timeout: 2 * 6000 }, async function (dob) {
    await this.testerbudPage.checkValueOfdateofbirth(dob);
});

Then('zThe value in DOJ field is {string}', { timeout: 2 * 6000 }, async function (doj) {
    await this.testerbudPage.checkValueOfdateofjoining(doj);
});

Then('zThe value in email field is {string}', { timeout: 2 * 6000 }, async function (email) {
    await this.testerbudPage.checkValueOfemail(email);
});

Then('zThe value in phone country code field is {string}', { timeout: 2 * 6000 }, async function (phonecountrycode) {
    await this.testerbudPage.checkValueOfphonecountrycode(phonecountrycode);
});

Then('zThe value in phone number field is {string}', { timeout: 2 * 6000 }, async function (phonenumber) {
    await this.testerbudPage.checkValueInphonenumber(phonenumber);
});

When('zI enter last name {string}', { timeout: 2 * 6000 }, async function (lastname) {
    await this.testerbudPage.enterlastname(lastname);
});

When('zI enter email {string}', { timeout: 2 * 6000 }, async function (email) {
    await this.testerbudPage.enteremail(email);
});

When('zI enter phone number {string}', { timeout: 2 * 6000 }, async function (enterphonenumberdata) {
    await this.testerbudPage.enterphonenumber(enterphonenumberdata);
});

When('zI enter dob in format YYYY-MM-DD {string}', { timeout: 2 * 6000 }, async function (dob) {
    await this.testerbudPage.enterdateofbirth(dob);
});

When('zI enter doj in format dd slash mm slash yyyy {string}', { timeout: 2 * 6000 }, async function (doj) {
    await this.testerbudPage.enterdateofjoining(doj);
});