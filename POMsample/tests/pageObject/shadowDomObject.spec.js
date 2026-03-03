import { baseShadowDomClass } from "../baseLibrary/baseShadowDom.spec"
export class obJectShadowDomClass extends baseShadowDomClass {

    /**
* @param {import('@playwright/test').Page } page
*/

    constructor(page) {
        super(page)
        this.menswear = this.page.locator("shop-tab a[href='/list/mens_outerwear']")
        this.shopItems = this.page.locator("shop-list-item")
        this.productItem = this.shopItems.locator('div.title:has-text("Men\'s Tech Shell Full-Zip")')
        this.sizeSelector = this.page.locator("select[id='sizeSelect']")
        this.qtySelector = this.page.locator("select[id='quantitySelect']")
        this.addtocartBtn = this.page.locator("button[aria-label='Add this item to cart']")
        this.viewcartBtn = this.page.locator("a[id='viewCartAnchor']")
        this.totalPrice = this.page.locator("span[class='subtotal']")
        this.checkoutBtn = this.page.locator("div[class='checkout-box'] a[href='/checkout']");

        this.emailField = this.page.locator("#accountEmail");
        this.phoneField = this.page.locator("#accountPhone");
        this.addressField = this.page.locator("#shipAddress");
        this.cityField = this.page.locator("#shipCity");
        this.stateField = this.page.locator("#shipState");
        this.zipCodeField = this.page.locator("#shipZip");
        this.countryField = this.page.locator("#shipCountry");
        this.cardNameField = this.page.locator("#ccName");
        this.cardNumberField = this.page.locator("#ccNumber");
        this.cardCVVField = this.page.locator("#ccCVV");
        this.placeOrderBtn = this.page.locator("shop-button[id='submitBox']")

    }
}