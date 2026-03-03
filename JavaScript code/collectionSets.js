let mySet = new Set(["watermellon", "apple", "peru", "guava"]);
mySet.add("mango");

console.info(mySet);

console.log(mySet.has("apple")); // Output: true
// Iterating over a Set
mySet.forEach(value => console.info(value));
mySet.delete("peru");
console.info(mySet);
console.info(mySet.entries());