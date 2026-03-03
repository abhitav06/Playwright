var a = ['java', 'python', 'c++', 'ruby', 'ruby'];

for (var i = 0; i < a.length; i++) {
    for (var j = i + 1; j < a.length; j++) {
        if (a[i] === a[j]) {
            console.info(`Duplicate element found: ${a[i]}`);
        }
        else {
            console.info(`No duplicate element found`);
        }
    }

};