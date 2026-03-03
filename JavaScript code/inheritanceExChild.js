import { FourWheeler } from "./inheritanceExParent.js";

class Cars extends FourWheeler {
    constructor(color, tyre, brand) {
        super(color);
        super.atyre = tyre;
        this.abrand = brand;
    }
    grandChildDisplay() {
        super.ChildDisplay();
        console.info("This is grandchild " + this.abrand);
    }
}
var ca = new Cars('Red', 'Apollo', 'BYD');
ca.grandChildDisplay();