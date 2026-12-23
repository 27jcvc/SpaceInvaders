# 👾 Space Invaders (TypeScript)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

Versión web del mítico arcade **Space Invaders**, programada en **TypeScript** orientado a objetos y compilada a JavaScript nativo para ejecutarse directamente en el navegador.

---

## 🎮 Cómo jugar

El objetivo es defender la base terrestre destruyendo a todo el ejército invasor antes de que logre descender hasta tu posición o acabar con tus vidas. Puedes jugar tanto con **teclado** como con **ratón**.

### ⌨️ Controles de teclado

| Tecla | Acción |
| :--- | :--- |
| `←` / `→` (o `A` / `D`) | Mover el destructor horizontalmente |
| `Espacio` | Disparar |
| `P` / `Esc` | Pausar o reanudar la partida |
| `R` / `Enter` | Reiniciar partida |

### 🖱️ Controles de ratón

| Acción con el ratón | Efecto |
| :--- | :--- |
| Mover el cursor horizontalmente | Desplazar el destructor |
| Clic izquierdo o clic derecho | Disparar |

---

## 🚀 Puesta en marcha

### Requisitos previos

- [Node.js](https://nodejs.org/) y `npm` instalados (solo necesarios si vas a modificar y recompilar el código TypeScript).
- Un navegador web moderno.

### Instalación y ejecución

1. **Clona el repositorio:**
   ```bash
   git clone [https://github.com/27jcvc/SpaceInvaders.git](https://github.com/27jcvc/SpaceInvaders.git)
   cd SpaceInvaders
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Compila TypeScript a JavaScript** (si editas archivos en `src/`):
   ```bash
   npx tsc -p src/tsconfig.json
   ```

4. **Lanza el juego:**  
   Abre `dist/SpaceInvaders.html` en tu navegador (recomendado usar **Live Server** en VS Code para evitar restricciones de carga local).

---

## 🗂️ Arquitectura del proyecto

El código fuente está modularizado en `src/` y se compila con *source maps* hacia `dist/js/`:

- **`src/SpaceInvaders.ts`** — Bucle principal del juego, gestión de eventos de teclado/ratón y coordinación entre entidades.
- **`src/Destructor.ts`** — Nave del jugador: movimiento, límites de pantalla y disparos.
- **`src/Exercit.ts`** — Formación, patrón de avance y comportamiento del ejército invasor.
- **`src/utils.ts`** — Funciones auxiliares compartidas.
- **`src/global.d.ts`** — Declaraciones de tipos globales de TypeScript.
- **`src/tsconfig.json`** — Configuración del compilador (`tsc`).
- **`dist/SpaceInvaders.html`** y **`dist/css/`** — Interfaz y estilos del juego.
- **`instruccions.md`** — Enunciado y especificaciones originales del proyecto.

---

## 🛠️ Desarrollo

El repositorio incluye configuración lista para **Visual Studio Code** (`.vscode/`), por lo que puedes compilar y depurar directamente usando los *source maps* generados en `dist/js/*.js.map`.

---

## 👤 Autor

Desarrollado por **[27jcvc](https://github.com/27jcvc)**.
