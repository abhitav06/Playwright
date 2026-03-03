export class baseSauceClass {

    /**
     * @param {import('@playwright/test').Page} page 
     */


    constructor(page) {
        this.page = page;
    }

    async openBrowser(url) {
        await this.page.goto(url);
    }

    async closeBrowser() {
        await this.page.close();
    }


}