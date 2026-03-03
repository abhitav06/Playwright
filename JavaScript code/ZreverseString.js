
// 1. Using built-in methods (split(), reverse(), join()) 
let str = "ABCD";

var rev = str.split('').reverse().join('');
console.log(rev);


//2. Using a for loop
let str1 = "QWERTY"
var rev1 = ""

for (let i = str1.length - 1; i >= 0; i--) {
    var rev1 = rev1 + str1[i];
}

console.log(rev1);