class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = "xpath=//input[@name='username']";
        this.passwordInput = "xpath=//input[@name='password']";
        this.loginButton = "xpath=//button[@type='submit']";
        this.dashboardSelector = "xpath=//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']";
    }

    async redirect(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }

    async isDashboardVisible() {
        await this.page.waitForTimeout(2000);
        return this.page.isVisible(this.dashboardSelector);
    }
}

module.exports = LoginPage;