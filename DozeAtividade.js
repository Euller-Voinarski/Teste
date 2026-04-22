const numInt = [5, 5, 3, 1];

numInt.sort((a, b) => a - b)

const menor = numInt[0];
const segundoMaior = numInt[1];
const maior = numInt[numInt.length - 1];

console.log("O menor número é: ", menor);
console.log("O segundo maior número é: ", segundoMaior);
console.log("O maior número é: ", maior);