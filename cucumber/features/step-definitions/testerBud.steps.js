const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const testerBudClass = require('../../pages/testerBud.page');

Given('I navigate to the E-commerce page using url {string}', async function (urlnm) {
    this.testbud = new testerBudClass(this.page);
    await this.testbud.redirect(urlnm);
});

When('I scrolldown and click on Back to homepage CTA', async function () {
    await this.testbud.scrolldownclick();
});

Then('I should see TesterBud homepage and click fight CTA', async function () {
    await this.testbud.redirecttoFlight();
});