let marks = [34, 67, 54, 88, 78, 96, 90, 67, 80, 75];
let sum = 0;
for (let i of marks) {
    sum += i;
}

let Avg = sum / marks.length



console.info(sum);
var check = 34 + 67 + 54 + 88 + 78 + 96 + 90 + 67 + 80 + 75;
if (sum == check) {
    console.info(`Sum of the value is correct`);
    console.info(`The Avg of class is ${Avg}`);
}