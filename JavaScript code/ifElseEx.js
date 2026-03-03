var age = 18;

console.info(age);
console.info(typeof (age));

if (age >= 18 && age <= 100) {
    console.info("Eligible for voting");
} else if (age <= 0 || age > 100) {
    console.info("invalid input");
} else if (age < 18 && age > 0) {
    console.info("not eligible for voting");
}
