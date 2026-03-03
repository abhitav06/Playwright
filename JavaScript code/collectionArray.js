var myArray = ["one", 1, 'two', 0.2, -2, true, false, 'four', 'false', 'true'];
console.log(myArray.length);
console.info(myArray);
myArray.push("three");
console.info(myArray);
myArray.pop();
console.info(myArray);
var test = myArray.join('/');
console.log(test);
//myArray.sort();
//console.log(myArray);
//myArray.reverse();
//console.log(myArray);
myArray.forEach(element => console.log(element));

function square(num) {
    return num * num;
}



let numbers = [2, 4, 6, 8, 10];

for (let i = 0; i < numbers.length; i++) {
    console.info(square(numbers[i]));
}

let numbers1 = [2, 3, 5, 7, 11, 13, 17];

let newArray = numbers1.slice(3);
console.log(newArray);

let prime_numbers = [2, 3, 5, 7, 9, 11, 13, 17];

// replace 1 element from index 4 by 13
let removedElement = prime_numbers.splice(2, 3);
console.log(removedElement);
console.log(prime_numbers);