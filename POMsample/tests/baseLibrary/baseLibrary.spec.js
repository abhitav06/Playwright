
export class baseLibraryClass {
    /**
     * @param {import('@playwright/test').Page } page
     */

    constructor(page) {
        this.page = page;

    }

    async launcBrowser(url) {
        await this.page.goto(url);
    }

    async closeBrowser() {
        await this.closeBrowser();
    }








}