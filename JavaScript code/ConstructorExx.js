class constructorEx {

    constructor(brand, milege, color) {
        this.abrand = brand;
        this.amilege = milege;
        this.acolor = color;
    }

    Display() {
        console.info("Twowheeler brand is " + this.abrand);
        console.info("Twowheeler milege is " + this.amilege);
        console.info("Twowheeler color is " + this.acolor);
    }

}

var Cone = new constructorEx('REnfield', '32kmp', 'navyBlue');
Cone.Display();

var Ctwo = new constructorEx('HondaCB', '40kmp', 'offWhite');
Ctwo.Display();

var Cthree = new constructorEx('Jawa', '35kmp', 'Vanila');
Cthree.Display();

var Cfour = new constructorEx('Trumph', '31kmp', 'black');
Cfour.Display();