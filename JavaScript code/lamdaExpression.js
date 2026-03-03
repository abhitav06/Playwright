// function = parameters/multiple => action/operation
var square = x => x * x;
console.log(square(5));

const multiply = (a, b) => a * b;
console.log(multiply(3, 4));

const greet = () => "Hello, World!";
console.log(greet());

const subtract = (a, b) => {
    const result = a - b;
    return result;
};
console.log(subtract(10, 4));

const numbers = [1, 2, 3, 4];
const doubled = numbers.map(num => num * 2);
console.log(doubled);

const obj = {
    count: 10,
    doSomethingLater() {
        setTimeout(() => {
            this.count++;
            console.log(this.count);
        }, 5000);
    }
};
obj.doSomethingLater();

const test = {
    data: 4,
    multiplybytwo() {
        setTimeout(() => {
            this.data++;
            console.log(this.data);
        }, 2000);

    }

};
test.multiplybytwo();

const test1 = {
    data: 7,
    multiplybytwo() {
        setTimeout(() => {
            this.data++;
            console.log(this.data);
        }, 3000);

    }

};
test1.multiplybytwo();