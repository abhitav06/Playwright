/* function largest(a, b, c) {

    if (a > b && a > c) {
        console.info(a + " a is largest among three ");
    }
    else if (b > a && b > c) {
        console.info(b + " b is largest among three ");
    }
    else {
        console.info(c + " c is largest among three ");
    }
}

largest(10, 20, 30); */


//ternary function
let a = 60;
let b = 70;
let c = 80;

let larg = c > (a > b ? a : b) ? c : (a > b ? a : b);
console.info(larg);