import { Destructor } from "./Destructor.js";
import { WIDTH, HEIGHT } from "./SpaceInvaders.js";

export function comprovarAreaJoc(xPos: number, yPos: number): [number, number] {
	if (xPos >= WIDTH) {
		xPos = 0;
	} else if (xPos < 0) {
		xPos = WIDTH;
	}

	if (yPos >= HEIGHT) {
		yPos = 0;
	} else if (yPos < 0) {
		yPos = HEIGHT;
	}
	return [xPos, yPos];
}

export function move(destructor: Destructor): void {
	document.addEventListener('mousemove', (movement) => destructor.move(movement.clientX));
	document.addEventListener('keydown', (movement) => destructor.move(movement.key));
	document.addEventListener('keyup', (movement) => destructor.move(movement.key, false));
}

export function atac(destructor: Destructor): void {
	document.addEventListener('keyup', (movement) => destructor.atac(movement.key));
	document.addEventListener('click', (movement) => destructor.atac(movement.button));
	
	document.addEventListener('contextmenu', function (event) {
	const shift = (event.shiftKey == true);
	if(shift) event.preventDefault();
	else event.preventDefault();
	destructor.atac(event.button)
	
	});
}