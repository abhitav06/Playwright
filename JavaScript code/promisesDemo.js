//Promises:

//"Producing code" is code that can take some time

//"Consuming code" is code that must wait for the result

//A Promise is an Object that links Producing code and Consuming code

const promise = new Promise((resolve, reject) => {
    setTimeout(() => reject("Task completed!"), 2000);
});

promise.then(result => console.log("in then " + result)).
    catch(error => console.error("in catch " + error));