const test = require('prompt-sync')();

var age = test('input your age');


console.info(age >= 18 && age < 100 ? (age > 18 ? 'u r greater that 18' : (age == 18 ? 'u r 18 yr old' : '')) : (age < 18 && age > 0 ? 'u r minor' : (age >= 100 ? 'max age reched' : '')));




/* if (age >= 18 && age < 100) {
    if (age > 18) {
        console.info('u r greater that 18');
    }
    else if (age == 18) {
        console.info('u r 18 yr old');
    }
}
else if (age < 18 && age > 0) {
    console.info('u r minor');
}
else if (age >= 100) {
    console.info('max age reched');
} */