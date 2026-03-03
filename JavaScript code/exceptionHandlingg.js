try {
    let age = -5;
    if (age < 0) {
        //test.Error.info();
        throw new Error("Age cannot be negative!");
    }
} catch (error) {
    console.info("this is catch");
    console.error(error.message);
}
finally {
    console.info("finally")
};