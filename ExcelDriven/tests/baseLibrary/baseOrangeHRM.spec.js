export class baseOrangeHRMClass {
    /**
     * @param {import ('@playwright/test').Page } page 
     */

    constructor(page) {
        this.page = page

    }

    async browserOpen(url) {
        await this.page.goto(url)
    }

    async browserClosed() {
        await this.page.close();
    }
}