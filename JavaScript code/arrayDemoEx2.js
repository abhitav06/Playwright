const fruits = ["orange", "Banana", "Apple", "mango", "tomato"];

console.info("Before sort : " + fruits);
fruits.sort();
console.info("After sort : " + fruits);

const morefruits = ["papaya", "cherry", "lemons"];
const allfruits = fruits.concat(morefruits);
console.info("Before sort : " + allfruits);
allfruits.sort();
console.info("After sort : " + allfruits);

var test = "test";

console.info(Array.isArray(fruits));
console.info(fruits instanceof Array);
console.info(Array.isArray(test));
console.info(test instanceof Array);

const tester = new Array("hello", "bhai");
console.info(tester);
