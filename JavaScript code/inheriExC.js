import { AnimalChild } from "./inheriExP.js";
class AnimalGrandchild extends AnimalChild {
    constructor(jungle, mungle, cungle) {
        super(jungle);
        this.mungle = mungle;
        this.cungle = cungle;
    }
    AniGchildDisplay() {
        console.info("This is Grandchild have " + this.jungle + this.mungle + this.cungle);
    }

}
var objGchild = new AnimalGrandchild('JJungle', 'MMungle', 'CCungle');
objGchild.AniGchildDisplay();
