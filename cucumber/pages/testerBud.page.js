class testerBudClass {

    constructor(page) {
        this.page = page
        this.BackCTA = "xpath=//a[@class='btn btn-outline-secondary']"
        this.FlightHref = "xpath=//a[@href='/flight-booking-scenarios']"

    }

    async redirect(url) {
        await this.page.goto(url)
    }

    async scrolldownclick() {
        await this.page.click(this.BackCTA);
    }

    async redirecttoFlight() {
        await this.page.click(this.FlightHref);
    }


}
module.exports = testerBudClass;