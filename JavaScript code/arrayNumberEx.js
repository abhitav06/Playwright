const Numbers = [32, 53, 766, 6, 22.2, 776, 145];

console.info(Numbers);
Numbers.sort();
console.info(Numbers);

Numbers.push(3243);
console.info("After push " + Numbers);
Numbers.unshift(324);
console.info("after unshift " + Numbers);
Numbers.pop();
console.info("After pop " + Numbers);
Numbers.shift();
console.info("After shift " + Numbers);

