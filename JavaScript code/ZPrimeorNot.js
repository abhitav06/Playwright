let num = 12;
var count = 0;

if (num > 1) {

    for (let i = 1; i <= num; i++) {

        if (Math.floor(num % i) == 0) {

            count++
        }
    }
    if (count == 2) {
        console.info(num + " is a prime number");
    } else {
        console.info(num + " is not a prime number");
    }

}
else {
    console.info(num + " is not a prime number");
}