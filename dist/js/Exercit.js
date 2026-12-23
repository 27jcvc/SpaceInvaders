import { ALIENS, COLUMNES, FILES } from "./SpaceInvaders.js";
export class Exercit {
    xPos;
    yPos;
    nAliens;
    exercit;
    direccion = (Math.random() < 0.5) ? -1 : 1;
    constructor() {
        this.xPos = 90;
        this.yPos = 40;
        this.nAliens = ALIENS;
        this.exercit = document.getElementById("aliens");
        this.exercit?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
        const alienOriginal = document.getElementById("alien");
        alienOriginal?.setAttribute("transform", "translate(-20 -15)");
        if (this.exercit) {
            for (let i = 0; i < FILES; i++) {
                for (let j = 0; j < COLUMNES; j++) {
                    this.exercit.innerHTML += `<use id="a${i}${j}" href="#alien" transform="translate(${j * 60 + 40} ${i * 40 + 30})"></use>`;
                }
            }
        }
    }
    mouExercit() {
        const animate = () => {
            this.xPos += (10 * this.direccion);
            if (this.xPos >= 150) {
                this.direccion = -1;
            }
            else if (this.xPos <= 30) {
                this.direccion = 1;
            }
            this.exercit?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
        };
        requestAnimationFrame(animate);
    }
    comprovarImpacte() {
        const animate = () => {
            const disparo = document.getElementById('disparo');
            if (disparo instanceof SVGGraphicsElement) {
                const dPosX = disparo.getCTM()?.e;
                const dPosY = disparo.getCTM()?.f;
                if (dPosX != null && dPosY != null) {
                    for (let i = 0; i < FILES; i++) {
                        for (let j = 0; j < COLUMNES; j++) {
                            const alien = document.getElementById(`a${i}${j}`);
                            if (!(alien instanceof SVGGraphicsElement)) {
                                continue;
                            }
                            const aPosX = alien.getCTM()?.e;
                            const aPosY = alien.getCTM()?.f;
                            const DISTANCIA_X = 30;
                            const DISTANCIA_Y = 30;
                            if (aPosX != null &&
                                aPosY != null &&
                                Math.abs(aPosX - dPosX) < DISTANCIA_X &&
                                Math.abs(aPosY - dPosY) < DISTANCIA_Y) {
                                alien.remove();
                                disparo.remove();
                            }
                        }
                    }
                }
            }
            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }
}
//# sourceMappingURL=Exercit.js.map