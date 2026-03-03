function vehicle(name, color) {

    this.name = name;
    this.color = color;
    let brand = "TATA ";

    let Model = function () {
        let carModel = brand + name;
        console.info(carModel);

    }

    this.getDeatils = function () {
        console.info("The name of car is " + this.name + " and color is " + this.color);
        Model();
    }

}

let obj = new vehicle('Nexon', 'pink');
obj.getDeatils();
