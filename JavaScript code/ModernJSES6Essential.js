const add = (a, b) => a + b;
console.log(add(2, 3)); // Output: 5
    

const nm = 'Abhi';
const grt = `Hello, ${nm}`;
console.log(grt);

const name = 'John';
const greeting = `Hello, ${name}!`;
console.log(greeting); // Output: Hello, John!

const [a, b] = [1, 2];
console.info({ a: 2, b: 4 });
const { name1, age } = { name1: 'Alice'.toUpperCase(), age: 25 };
//const {nm2,ag2} = {ag2:10,nm2:"hello"};
//console.info(ag2,nm2);
console.info({ name1: "tester", age: 30 });

function greet(name2 = 'Guest') {
    return name2;
}

console.log(`Hello, ${greet('test')}`);

// varargs
function sum(...numbers) {
    //return numbers.reduce((acc, num) => acc + num, 10);
    var element = 0;
    for (let index = 0; index < numbers.length; index++) {

        //element = array[index];
        element = element + numbers[index];
    }
    return element;
}

console.info(sum(10, 20, 30, 40, 50, 60, 70));

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5, 6];

console.info(arr1 + "," + arr2);

function* generator() {
    yield "a";
    yield "b";
    yield "c";
}
const gen = generator();
console.log(gen.next().value); // Output: 1
console.log(gen.next().value);
console.log(gen.next().value);