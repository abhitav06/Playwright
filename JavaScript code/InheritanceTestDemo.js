export class parent {
    constructor(name) {
        this.namedata = name;
    }

    parentMethod() {
        console.info("parent class name is " + this.namedata);
    }

}

export class child extends parent {

    constructor(name, childname) {
        super(name);
        this.childdata = childname

    }

    childMethod() {
        super.parentMethod();
        console.info("this is child method " + this.childdata);

    }
}

//var chobj = new child("parent1", "child1");
//chobj.parentMethod();
//chobj.childMethod();