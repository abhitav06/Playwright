const cars = ["TATA", "SUZUKI", "BMW", "VOLVO"];

var car = cars[1];
console.info(car);

let lastcar = cars[cars.length - 1];
console.info("last car is " + lastcar);

cars[0] = "Ferrari";
console.info(cars);

console.info("Normal for loop");
for (let i = 0; i < cars.length; i++) {
    console.info(cars[i]);
}

cars.push("(push)MAHINDRA");
console.info(cars);
cars.unshift("(unshift)Audi");
console.info(cars);

let lastcar1 = cars.pop();  // remove last object
let firstcar1 = cars.shift(); // remove first object

for (let i = 0; i < cars.length; i++) {
    console.info(cars[i]);
    if (cars[i] == "SUZUKI") {
        console.info("sasti gadi present");
    }
    else {
        console.info("sasti gadi not present");
    }
}


cars.forEach(function (value) {
    console.log(value);
}
);

