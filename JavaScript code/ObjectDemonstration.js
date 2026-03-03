class MarkerClass {
    constructor(color, company) {
        this.colorvalue = color;
        this.companyvalue = company;

    }

    marketDeatails2(a, b) {
        console.info("color is " + a);
        console.info("color is " + b);
    }

    markerDetails() {
        console.info("color is " + this.colorvalue);
        console.info("company is " + this.companyvalue);

    }

}

var test = new MarkerClass("green", "camlin");
test.markerDetails();
var test1 = new MarkerClass("blue", "hello");
test.markerDetails();

var test2 = new MarkerClass("", "");
test.marketDeatails2("red", "natraj");