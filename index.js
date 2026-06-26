const numSecreto = Math.floor(Math.random() * 100) + 1;
console.log(numSecreto);
let intentos = 5;
let mensajePrompt = `Adivina el numero secreto, del 1 al 100, Tienes ${intentos} intentos`;
let pregunta;
do {
    pregunta = parseInt(prompt(mensajePrompt));
    let diferencia = Math.abs(numSecreto - pregunta);

    if (diferencia === 0) {
        console.log(`Adivinaste!`);
        break;
    } else if (diferencia <= 5) {
        mensajePrompt = `Muy caliente, intenta de nuevo: ${intentos - 1}`;
    } else if (diferencia <= 10) {
        mensajePrompt = `Caliente, intenta de nuevo: ${intentos - 1}`;
    } else if (diferencia <= 20) {
        mensajePrompt = `Tibio, intenta de nuevo: ${intentos - 1}`;
    } else {
        mensajePrompt = `Frio, intenta de nuevo: ${intentos - 1}`;
    }

    intentos--;
} while (pregunta !== numSecreto && intentos > 0);

if (intentos === 0 && pregunta !== numSecreto) {
    mensajePrompt = `Te quedaste sin intentos, el numero era ${numSecreto}`;
}

