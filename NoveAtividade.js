const prompt = require('prompt-sync')();

console.log("Digite a primeira palavra: ");
const palavra1 = prompt();
console.log("Digite a segunda palavra: ");
const palavra2 = prompt();


const p1Limpa = palavra1.toLowerCase();
const p2Limpa = palavra2.toLowerCase();


const p1Ordenada = p1Limpa.split("").sort().join("");
const p2Ordenada = p2Limpa.split("").sort().join("");


if (p1Ordenada === p2Ordenada) {
    console.log(`${palavra1} e ${palavra2} são anagramas!`);
} else {
    console.log("Não são anagramas.");
}