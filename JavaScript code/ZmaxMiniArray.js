const a = [67, 23, 98, 4, 90, 132, 67, -7,];

max = a[0];

for (i = 0; i < a.length; i++) {
    if (a[i] > max) {
        max = a[i]
    }
};

console.info(`The maximum array value is ${max}`)

mini = a[0];

for (i = 0; i < a.length; i++) {
    if (a[i] < mini) {
        mini = a[i]
    }
};

console.info(`The Minimum array value is ${mini}`);