const scanner = require('prompt-sync')();

const age = scanner('Enter your age ');

console.info(age >= 5 && age <= 10 ? (age == 5 ? 'u r eligible for yellow' : (age == 10 ? 'u r eligible for green' : '')) :
    (age >= 11 && age <= 15 ? (age == 11 ? 'u r eligible for red' : (age == 15 ? 'u r eligible for purple' : '')) :
        (age >= 16 && age <= 20 ? (age == 16 ? 'u r eligible for brown' : (age == 20 ? 'u r eligible for orage' : (age >= 21 ? (age == 21 ? 'u r eligible for blue' : 'u r eligible for black') : ''))) : '')));



/* if (age >= 5 && age <= 10) {
    if (age == 5) {
        console.info('u r eligible for yellow');
    }
    else if (age == 10) {
        console.info('u r eligible for green');
    }
}
else if (age >= 11 && age <= 15) {
    if (age == 11) {
        console.info('u r eligible for red');
    }
    else if (age == 15) {
        console.info('u r eligible for purple');
    }
}
else if (age >= 16 && age <= 20) {
    if (age == 16) {
        console.info('u r eligible for brown');
    }
    else if (age == 20) {
        console.info('u r eligible for orage');
    }
}
else if (age >= 21) {
    if (age == 21) {
        console.info('u r eligible for blue');
    }
    else {
        console.info('u r eligible for black');
    }
} */