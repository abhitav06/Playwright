class MethodsssEx {

    Twowheeler(brand, milege, color) {
        this.abrand = brand; // "brand";  //we can directly hardcode value here
        this.amilege = milege;
        this.acolor = color;
    }

    Display() {
        console.info("Twowheeler brand is " + this.abrand);
        console.info("Twowheeler milege is " + this.amilege);
        console.info("Twowheeler color is " + this.acolor);
    }

}

var two = new MethodsssEx();
two.Twowheeler('Honda', '35kmp', 'DuskyGreen');
//two.Twowheeler();
two.Display();
