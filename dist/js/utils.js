import { WIDTH, HEIGHT } from "./SpaceInvaders.js";
export function comprovarAreaJoc(xPos, yPos) {
    if (xPos >= WIDTH) {
        xPos = 0;
    }
    else if (xPos < 0) {
        xPos = WIDTH;
    }
    if (yPos >= HEIGHT) {
        yPos = 0;
    }
    else if (yPos < 0) {
        yPos = HEIGHT;
    }
    return [xPos, yPos];
}
export function move(destructor) {
    document.addEventListener('mousemove', (movement) => destructor.move(movement.clientX));
    document.addEventListener('keydown', (movement) => destructor.move(movement.key));
}
export function atac(destructor) {
    document.addEventListener('keydown', (movement) => destructor.atac(movement.key));
    document.addEventListener('click', () => destructor.atac(' '));
}
//# sourceMappingURL=utils.js.map