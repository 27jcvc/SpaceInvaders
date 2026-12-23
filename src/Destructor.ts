import { comprovarAreaJoc } from "./utils.js";

export class Destructor {
	xPos: number;
	yPos: number;
	nau: HTMLElement | SVGElement | null;
	frame : number | undefined;

	constructor() {
		// Inicialitzar valors
		this.xPos = 320; // Posició horitzontal de la nau
		this.yPos = 460; // Posició vertical de la nau

		// Moure la nau a la posició inicial
		this.nau = document.getElementById("nau");
		this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
	}



	// TODO: Cuando pulsas ambas teclas se mueve mas rapido de lo normal.
	// TODO: Falta mejorar la movilidad del jugador con las teclas, cuando vas de izquierda a derecha a veces se congela y queda parado
	move(movement: string | number, pressed = true): void {

		if (typeof movement === "number") {
			this.xPos = movement;
			this.update();
			return;
		}

		const keysLeft = ["ArrowLeft", "A", "a"];
		const keysRight = ["ArrowRight", "D", "d"];

		if (!pressed) {
			if (this.frame !== undefined) {
				cancelAnimationFrame(this.frame);
				this.frame = undefined;
			}
			return;
		}

		if (this.frame !== undefined) return;

		const animate = (): void => {
			const left = keysLeft.includes(movement);
			const right = keysRight.includes(movement);

			if (left) this.xPos--;
			if (right) this.xPos++;

			this.update();
			this.frame = pressed
            ? requestAnimationFrame(animate)
            : undefined;
		}

		this.frame = requestAnimationFrame(animate);
	}

	update(): void {
		[this.xPos, this.yPos] = comprovarAreaJoc(this.xPos, this.yPos);
		this.nau?.setAttribute(
			"transform",
			`translate(${this.xPos} ${this.yPos})`
		);
	}

	atac(movement: string | number): void {
		const keysPermetes = [' ', 'Enter'];
		const clicksPermetes = [0, 2];
		if (typeof movement === 'string' && !keysPermetes.includes(movement)) return;
		if (typeof movement === 'number' && !clicksPermetes.includes(movement)) return;
		
		if(this.disparoExists()) return;

		const disparo = this.crearDisparo();
		let yPos = this.yPos;
		let xPos = this.xPos;

		const animate = (): void => {

			yPos -= 8;
			disparo!.setAttribute("transform", `translate(${xPos} ${yPos})`);

			if (yPos > 0) {
				requestAnimationFrame(animate);
			} else {
				disparo!.remove();
			}
		};

		requestAnimationFrame(animate);
	}
	crearDisparo() {
		const joc = document.getElementById('joc');
		if (!joc) return;
		const disparo = document.createElementNS("http://www.w3.org/2000/svg", "path");
	
		disparo.id = "disparo";
		disparo.setAttribute("d", "M-2.5 8 V-2 C-2.5 -5.5 -1.3 -8.5 0 -10 C1.3 -8.5 2.5 -5.5 2.5 -2 V8 Z");
		disparo.setAttribute("stroke", "#3c00ff");
		disparo.setAttribute("stroke-width", "2");
		disparo.setAttribute("fill", "none");
		joc.appendChild(disparo);

		return disparo;
	}

	disparoExists(){
		return document.getElementById('disparo') !== null;
	}

}