export class Animalparent {
    constructor(jungle) {

        this.jungle = jungle;

    }
    AnimalPDisplay() {
        console.info("This is AnimalP class and only have " + this.jungle);
    }
}


export class AnimalChild extends Animalparent {
    constructor(jungle, mungle) {
        super(jungle);
        this.mungle = mungle;
    }
    AnimalCDisplay() {
        console.info("This is AnimalChild class and have " + this.mungle + "And super with " + this.jungle);
        super.AnimalPDisplay();
    }

}
var objAni = new AnimalChild('objjungle', 'Objmungle');
objAni.AnimalCDisplay();