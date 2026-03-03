const scan = require('prompt-sync')();
let num = scan(`Enter the student Marks : `);

var grade;


if (num >= 80 && num <= 100) {
    grade = `A`;   //console.info(`A`);
} else if (num <= 79 && num >= 70) {
    grade = `B`;  //console.info(`B`);
} else if (num <= 69 && num >= 60) {
    grade = `C`;  //console.info(`C`);
} else {
    grade = `D`;  //console.info(`D`);
}

console.info(`As per student Marks ${num} student will get grade ${grade}`);