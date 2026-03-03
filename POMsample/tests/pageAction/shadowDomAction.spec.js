import { expect } from "@playwright/test";
import { obJectShadowDomClass } from "../pageObject/shadowDomObject.spec";

export class ActionShadowDomClass extends obJectShadowDomClass {
    /**
* @param {import('@playwright/test').Page } page
*/
    constructor(page) {
        super(page)
    }

    async actionMethod() {
        await this.menswear.click();
        await this.productItem.click();
    }
    async selectMethod(size, qty) {
        await this.sizeSelector.selectOption(size);
        await this.qtySelector.selectOption(qty);
    }
    async addtocartMethod() {
        await this.addtocartBtn.click();
        await this.viewcartBtn.click();
    }
    async checkoutPageConfirm(priceValue) {
        await expect(this.totalPrice).toHaveText(priceValue);
        await this.checkoutBtn.click();
    }

    async AccountInfo(EmailIn, phoneNo) {
        await this.emailField.fill(EmailIn);
        await this.phoneField.fill(phoneNo);
    }

    async shipAddress(adres, city, state, zip, cntry) {
        await this.addressField.fill(adres);
        await this.cityField.fill(city);
        await this.stateField.fill(state);
        await this.zipCodeField.fill(zip);
        await this.countryField.selectOption(cntry);
    }

    async cardDetails(ccName, ccNum, cCVV) {
        await this.cardNameField.fill(ccName);
        await this.cardNumberField.fill(ccNum);
        await this.cardCVVField.fill(cCVV)
        await this.placeOrderBtn.click();
    }


}