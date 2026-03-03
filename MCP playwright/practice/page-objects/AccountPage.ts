import { Page } from '@playwright/test';

export class AccountPage {
    constructor(private page: Page) { }

    async openNewAccount() {
        await this.page.click('a:has-text("Open New Account")');
    }

    async accountOverview() {
        await this.page.click('a:has-text("Accounts Overview")');
    }

    async transferFunds() {
        await this.page.click('a:has-text("Transfer Funds")');
    }

    async billPay() {
        await this.page.click('a:has-text("Bill Pay")');
    }

    async findTransactions() {
        await this.page.click('a:has-text("Find Transactions")');
    }

    async updateContactInfo() {
        await this.page.click('a:has-text("Update Contact Info")');
    }
}
