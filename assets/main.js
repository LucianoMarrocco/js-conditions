console.log("Prova js esercizio pioggiq")

let temperatura = prompt("Quanti gradi ci sono fuori?")
let message;

if (temperatura <= 15) {
    let rain = prompt("piove")
    if (rain === "si") {
        message = "metti l'impermeabile";
    } else {
        message = "metti la giacca"
    }
} else {
    message = "vai leggero"
}
console.log(message);