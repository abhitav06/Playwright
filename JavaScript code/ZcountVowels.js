/* 

function countVowels(stg) {

    let count = 0;

    for (let char of stg) {

        console.info(char);
        if (char == `a` || char == `e` || char == `i` || char == `o` || char == `u`) {
            count++
        }

    }
    console.info(count);

}
countVowels(`something`);
 */

// By using Array fuction
const countVow = (str) => {

    let count = 0;

    for (let char of str) {
        if (char == `a` || char == `e` || char == `i` || char == `o` || char == `u`) {
            count++
        }

    }
    console.info(count);
}
countVow(`aeiou`);