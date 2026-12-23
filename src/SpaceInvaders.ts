///////////////////////////////////////////////////////////
// Alumnes: Julio Vazquez
///////////////////////////////////////////////////////////

import { Destructor } from "./Destructor.js";
import { Exercit } from "./Exercit.js";
import { atac, move } from "./utils.js";

export const FILES = 5; // Nombre de files de l'exèrcit dels aliens
export const COLUMNES = 8; // Nombre de columnes de l'exèrcit dels aliens
export const ALIENS = FILES * COLUMNES; // Nombre total d'aliens

export const WIDTH = 640; // Amplada de l'àrea de joc
export const HEIGHT = 480; // Alçada de l'àrea de joc

function init(): void {
	// Crear la nau i l'exèrcit dels aliens
	const destructor = new Destructor;
	const exercit = new Exercit;

	// void exercit;
	move(destructor);
	atac(destructor);
	exercit.comprovarImpacte();

	// document.addEventListener('mousemove', (movement) => alert(movement.clientX));
	setInterval(() => exercit.mouExercit(), 128);
}


init();

