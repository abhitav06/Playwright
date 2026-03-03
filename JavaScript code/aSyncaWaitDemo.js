//Async/Await:

//A syntactic sugar over promises, 
// making asynchronous code look synchronous and easier to read.

//async makes a function return a Promise

//await makes a function wait for a Promise

asyncFunc = async () => {
    const response = await fetch("https://api.github.com/users/article/promise-chaining/user.json");
    const data = await response.text();
    //console.info(data);
    return data;
}

console.log(1);
console.log(2);

asyncFunc().then(data => console.log(data));

console.log(3);
console.log(4);