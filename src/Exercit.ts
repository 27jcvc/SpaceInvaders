
import { ALIENS, COLUMNES, FILES } from "./SpaceInvaders.js";

export class Exercit {
	xPos: number;
	yPos: number;
	nAliens: number;
	exercit: HTMLElement | SVGElement | null;
	direccion = (Math.random() < 0.5) ? -1 : 1;

	constructor() {
		// Inicialitzar valors
		this.xPos = 90; // Posició horitzontal de l'exèrcit d'aliens
		this.yPos = 40; // Posició vertical de l'exèrcit d'aliens
		this.nAliens = ALIENS;

		// Posicionar l'exèrcit dels aliens
		this.exercit = document.getElementById("aliens");
		this.exercit?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);

		// Moure l'alien original fora de l'àrea de joc
		const alienOriginal = document.getElementById("alien");
		alienOriginal?.setAttribute("transform", "translate(-20 -15)");


		// Crear còpies de l'alien original
		if (this.exercit) {
			for (let i = 0; i < FILES; i++) {
				for (let j = 0; j < COLUMNES; j++) {
					this.exercit.innerHTML += `<use id="a${i}${j}" href="#alien" transform="translate(${j * 60 + 40} ${i * 40 + 30})"></use>`;
				}
			}
		}

		// Nose si hara falta comprovar el area de juego de los aliens
		// [this.xPos, this.yPos] = comprovarAreaJoc(this.xPos, this.yPos);
	}

	// TODO: ir haciendo que vaya siendo mas rapido el movimiento del ejercito dependiendo del tiempo de juego.
	mouExercit(): void {
		const animate = (): void => {
			this.xPos += (10 * this.direccion);
			// requestAnimationFrame(animate);
			

			if (this.xPos >= 150) {
				this.direccion = -1;
			} else if (this.xPos <= 30) {
				this.direccion = 1;
			}

			this.exercit?.setAttribute(
				"transform",
				`translate(${this.xPos} ${this.yPos})`
			);
		};

		requestAnimationFrame(animate);
	}
}