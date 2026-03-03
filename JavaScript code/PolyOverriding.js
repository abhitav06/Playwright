class polyparent {

    test(a) {
        console.info("This parent method with name test " + a);
    }

}

class polychild extends polyparent {

    test(a) {
        console.info("This child method with name test " + a);
        super.test();

    }

}

class polygrandchild extends polychild {

    test(a) {
        console.info("This grandchild method with name test " + a);
    }

}

var poly = new polychild();
poly.test("something");
