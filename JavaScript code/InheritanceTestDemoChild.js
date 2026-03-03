import { child } from "./InheritanceTestDemo.js";

class grandchild extends child {

    constructor(name, childnamedata, grandchildname) {
        super(name);
        super.childdata = childnamedata;
        this.grandchildname = grandchildname;

    }

    grandchildMethod() {
        super.childMethod();
        console.info("grand child class name is " + this.grandchildname);
    }

}

var grObj = new grandchild("parent no 1", "child num 2", "grand child num 3");
grObj.grandchildMethod();
