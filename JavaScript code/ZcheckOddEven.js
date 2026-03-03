//const scanner = require('prompt-sync')();

var Num = 123456789; //scanner('Input the number');


var evenCount = 0;
var oddCount = 0;

/* while (Num != 0) {

    let Rem = Num % 10; //last digit

    if (Rem % 2 == 0) {
        evenCount++
    }
    else {
        oddCount++
    }
    Num = Math.floor(Num / 10); // remove last digit

}
console.info(evenCount);
console.info(oddCount); */



// with array

let Myarr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

for (var i = 0; i < Myarr.length; i++) {

    if (Myarr[i] % 2 == 0) {
        evenCount++
    }
    else {
        oddCount++
    }

}
console.info(evenCount);
console.info(oddCount);