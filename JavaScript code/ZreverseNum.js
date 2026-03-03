const scan = require('prompt-sync')();

var num = scan('Please input your Num');

console.info('num value before the reverse ' + num);

var rev = 0;

/* while (num != 0) {

    lastdigit = num % 10;
    rev = rev * 10 + lastdigit;
    num = Math.floor(num / 10);

}
console.info(rev); */
let result = num.toString().split('').reverse().join('');
console.log(result);