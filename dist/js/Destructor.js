import { comprovarAreaJoc } from "./utils.js";
export class Destructor {
    xPos;
    yPos;
    nau;
    constructor() {
        this.xPos = 320;
        this.yPos = 460;
        this.nau = document.getElementById("nau");
        this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
    }
    move(movement) {
        const animate = () => {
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
            }
            else if (typeof movement === "number")
                this.xPos = movement;
            [this.xPos, this.yPos] = comprovarAreaJoc(this.xPos, this.yPos);
            this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
        };
        requestAnimationFrame(animate);
    }
    moveMouse(movement) {
        const animate = () => {
            this.xPos = movement;
            [this.xPos, this.yPos] = comprovarAreaJoc(this.xPos, this.yPos);
            this.nau?.setAttribute("transform", `translate(${this.xPos} ${this.yPos})`);
        };
        requestAnimationFrame(animate);
    }
    atac(movement) {
        const keysPermetes = [' ', 'Enter'];
        if (!keysPermetes.includes(movement))
            return;
        const joc = document.getElementById('joc');
        if (!joc)
            return;
        const disparo = document.createElementNS("http://www.w3.org/2000/svg", "path");
        disparo.id = "disparo";
        disparo.setAttribute("d", "M-2.5 8 V-2 C-2.5 -5.5 -1.3 -8.5 0 -10 C1.3 -8.5 2.5 -5.5 2.5 -2 V8 Z");
        disparo.setAttribute("stroke", "#3c00ff");
        disparo.setAttribute("stroke-width", "2");
        disparo.setAttribute("fill", "none");
        joc.appendChild(disparo);
        let yPos = this.yPos;
        const animate = () => {
            yPos -= 8;
            disparo.setAttribute("transform", `translate(${this.xPos} ${yPos})`);
            if (yPos > 0) {
                requestAnimationFrame(animate);
            }
            else {
                disparo.remove();
            }
        };
        requestAnimationFrame(animate);
    }
}
//# sourceMappingURL=Destructor.js.map