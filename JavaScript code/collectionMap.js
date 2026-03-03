let myMap = new Map();


myMap.set("name", "freeCodeCamp");
myMap.set("type", "blog");
console.info(myMap.entries());
console.log(myMap.get("name")); // Output: freeCodeCamp
// Iterating over a Map
myMap.forEach((value, key) => console.log(`${key}: ${value}`));
console.info(myMap.keys());
console.info(myMap.values());
console.info(myMap.delete("type"));
console.info(myMap);
console.info(myMap.size);
myMap.clear();
console.info(myMap);