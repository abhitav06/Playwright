export class vehicle {
    constructor(brand, fuel, color) {
        this.abrand = brand;
        this.afuel = fuel;
        this.acolor = color;
    }

    ParentDisplay() {
        console.info("This vehicle brand is " + this.abrand);
        console.info("This vehicle fuel is " + this.afuel);
        console.info("This vehicle color is " + this.acolor);
    }

}

export class FourWheeler extends vehicle {
    constructor(brand, fuel, color, tyre) {
        //super(brand);
        //super(fuel);
        super(color);
        this.atyre = tyre;
    }

    ChildSpecmethod() {
        console.info("This is ChildSpecmethod " + this.atyre);
    }

    ChildDisplay() {
        this.ParentDisplay();
        this.ChildSpecmethod();
    }

}
var Veh = new FourWheeler("SmokyWhite", "CEAT", "wqewqr", "wrweewr");
Veh.ChildDisplay();
