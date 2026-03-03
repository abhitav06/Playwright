const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const LoginPage = require('../../pages/login.page');


Given('I navigate to the login page using url {string}', async function (urlName) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.redirect(urlName);
});

When('I login with valid credentials username {string} and password {string}', async function (username, password) {
    await this.loginPage.login(username, password);
});

Then('I should see the dashboard', { timeout: 2 * 6000 }, async function () {
    const visible = await this.loginPage.isDashboardVisible();
    expect(visible).to.be.true;
});