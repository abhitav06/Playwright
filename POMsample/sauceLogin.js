exports.sauceLogin = class sauceLogin {

    constructor(page) {
        this.page = page

        this.username = page.locator("xpath=//input[@id='user-name']");
        this.password = page.locator("xpath=//input[@id='password']");
        this.submitBtn = page.locator("xpath=//input[@id='login-button']");

    }

    async gotoMethod() {
        await this.page.goto('https://www.saucedemo.com');
    }

    async loginScene(user, pass) {

        await this.username.fill(user);
        await this.password.fill(pass);
        await this.submitBtn.click();

    }




}