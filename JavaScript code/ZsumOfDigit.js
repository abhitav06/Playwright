var Num = 12349;

var sum = 0;

while (Num > 0) {

    sum = sum + Num % 10;
    Num = Math.floor(Num / 10);

}
console.info(sum);