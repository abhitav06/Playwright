function Employess(name, age, baseSalary) {

    this.name = name;
    this.age = age;
    this.baseSalary = baseSalary;
    let mounthlysalary = 1000;


    var CalculateFinalSalary = function () {
        let finalsalary = baseSalary + mounthlysalary;
        console.info("final salary " + finalsalary);
    }

    this.getEmpDetails = function () {
        console.info("Name " + this.name + "Age " + this.age);
        CalculateFinalSalary();
        printTestData("good morning");
    }

    var printTestData = function (a) {
        console.info("value of the variable a " + a)
    }


}
var empObj = new Employess('maddy', '23', '25000');
empObj.getEmpDetails();


