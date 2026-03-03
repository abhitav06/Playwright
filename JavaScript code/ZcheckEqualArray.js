const a = [1, 2, 3, 4, 5];
const b = [1, 2, 3, 4, 6];

status = true;


if (a.length == b.length) {
    for (i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
            status = false;
        }
    }
}
else {
    status = false;
};

console.info(`Both array are equal: ${status}`);

