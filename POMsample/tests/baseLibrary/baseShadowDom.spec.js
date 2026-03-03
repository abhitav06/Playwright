export class baseShadowDomClass {
    /**
 * @param {import('@playwright/test').Page } page
 */
    constructor(page) {
        this.page = page;
    }

    async launchBrowser(url) {
        await this.page.goto(url);
    };

    async closeBrowserMethod() {
        await this.page.closeBrowser();
    };



}