import { Page } from '@playwright/test';

export class RegistrationPage {
    constructor(private page: Page) { }

    async goto() {
        await this.page.goto('https://parabank.parasoft.com');
        await this.page.click('a:has-text("Register")');
    }

    async register(userData: { firstName: string; lastName: string; address: string; city: string; state: string; zipCode: string; phone: string; ssn: string; username: string; password: string; }) {
        await this.page.fill('input[name="customer.firstName"]', userData.firstName);
        await this.page.fill('input[name="customer.lastName"]', userData.lastName);
        await this.page.fill('input[name="customer.address.street"]', userData.address);
        await this.page.fill('input[name="customer.address.city"]', userData.city);
        await this.page.fill('input[name="customer.address.state"]', userData.state);
        await this.page.fill('input[name="customer.address.zipCode"]', userData.zipCode);
        await this.page.fill('input[name="customer.phoneNumber"]', userData.phone);
        await this.page.fill('input[name="customer.ssn"]', userData.ssn);
        await this.page.fill('input[name="customer.username"]', userData.username);
        await this.page.fill('input[name="customer.password"]', userData.password);
        await this.page.fill('input[name="repeatedPassword"]', userData.password);
        await this.page.click('input[value="Register"]');
    }
}
