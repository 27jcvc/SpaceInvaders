import { comprovarAreaJoc } from "./utils.js";

export class Destructor {
	xPos: number;
	yPos: number;
	nau: HTMLElement | SVGElement | null;

	constructor() {
		// Inicialitzar valors
		this.xPos = 320; // Posició horitzontal de la nau
		this.yPos = 460; // Posició vertical de la nau

		// Moure la nau a la posició inicial
		this.nau = document.getElementById("nau");
		this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
	}



	// TODO: Cuando pulsas ambas teclas se mueve mas rapido de lo normal.
	move(movement: string | number): void {
		const animate = (): void => {

			if (typeof movement === "string") {
				switch (movement) {
					case 'ArrowLeft':
					case 'A':
					case 'a':
						this.xPos -= 8;
						break;
					case 'ArrowRight':
					case 'D':
					case 'd':
						this.xPos += 8;
						break;
				}
			} else if(typeof movement === "number") this.xPos = movement;

			[this.xPos, this.yPos] = comprovarAreaJoc(this.xPos, this.yPos);
			this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
		};

		requestAnimationFrame(animate);
	}

	moveMouse(movement: number): void {
		const animate = (): void => {

			this.xPos = movement;

			[this.xPos, this.yPos] = comprovarAreaJoc(this.xPos, this.yPos);
			this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
		};

		requestAnimationFrame(animate);
	}


	// TODO: La nau només pot disparar un míssil cada vegada (fins que el míssil no toqui un alien o surti de pantalla, no pot tornar a disparar).
	atac(movement: string): void {
		const keysPermetes = [' ', 'Enter'];
		if (!keysPermetes.includes(movement)) return;

		const joc = document.getElementById('joc');
		if (!joc) return;

		const disparo = document.createElementNS("http://www.w3.org/2000/svg", "path");
		disparo.id = "disparo";
		disparo.setAttribute("d", "M-2.5 8 V-2 C-2.5 -5.5 -1.3 -8.5 0 -10 C1.3 -8.5 2.5 -5.5 2.5 -2 V8 Z");
		disparo.setAttribute("stroke", "#3c00ff");
		disparo.setAttribute("stroke-width", "2");
		disparo.setAttribute("fill", "none");
		joc.appendChild(disparo);

		let yPos = this.yPos;

		const animate = (): void => {
			yPos -= 8;
			disparo.setAttribute("transform", `translate(${this.xPos} ${yPos})`);

			if (yPos > 0) {
				requestAnimationFrame(animate);
			} else {
				disparo.remove();
			}
		};

		requestAnimationFrame(animate);
	}
}