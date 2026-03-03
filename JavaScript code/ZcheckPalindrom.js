const scan = require('prompt-sync')();

var num = scan('give the input num');
var checkNum = num;
var rev = 0;

console.info('Before the Reverse ' + num);

while (num != 0) {
    rev = (rev * 10) + (num % 10);
    num = Math.floor(num / 10);
}
console.info('After the  Reverse' + rev);
console.info(checkNum);

if (rev == checkNum) {
    console.info('Given no is palindrom');
}
else {
    console.info('given no is not palindrom');
}

// var result = checkNum.toString().split('').reverse().join('');
// console.info(result);

