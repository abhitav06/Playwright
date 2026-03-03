class MarketClass1 {

    color = "red";
    company = "camlin";

    markerInfo(colordata, companydata) {
        console.info("color is " + colordata);
        console.info("company is " + companydata);

    }

    markerInfo(colordata, companydata, price) {
        console.info("color is " + colordata);
        console.info("company is " + companydata);
        console.info("price is " + price);

    }
}

var tester = new MarketClass1();
tester.markerInfo("red", "hello");
tester.markerInfo("green", "world", "250");