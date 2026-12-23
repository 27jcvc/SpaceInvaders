import { Destructor } from "./Destructor.js";
import { Exercit } from "./Exercit.js";
import { atac, move } from "./utils.js";
export const FILES = 5;
export const COLUMNES = 8;
export const ALIENS = FILES * COLUMNES;
export const WIDTH = 640;
export const HEIGHT = 480;
function init() {
    const destructor = new Destructor;
    const exercit = new Exercit;
    move(destructor);
    atac(destructor);
    exercit.comprovarImpacte();
    setInterval(() => exercit.mouExercit(), 128);
}
init();
//# sourceMappingURL=SpaceInvaders.js.map