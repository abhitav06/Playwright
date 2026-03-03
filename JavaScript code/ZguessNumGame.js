let Num = 8;
let userNum = prompt(`Guess the Number which i am Thinking`);

while (userNum != Num) {
    userNum = prompt(`oopps..! sorry wrong Number guess again: `);
}
console.info(`Yayy..**right guess You won **`);