const string = "No duplicate element found";

var lent = string.length;
console.info(`length of string is: ` + lent);


const removedstring = string.replaceAll('e', '');

var rlent = removedstring.length;
console.info(`length of removedstring is: ` + rlent);


const totalcharacter = lent - rlent;
console.info(`totalcharacter ` + totalcharacter);