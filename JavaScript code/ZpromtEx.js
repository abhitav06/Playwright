let scan = require('prompt-sync')();

var num = scan('Input the number');

console.info(`Given input no is ${num}`);

if (num % 5 == 0) {
    console.info(`Given no ${num} is Multiple of 5`);
} else {
    console.info(`Given no ${num} is Not Multiple of 5`);
};