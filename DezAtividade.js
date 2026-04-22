const numInt = [7, 11, 3, 5, 8];

numInt.sort((a, b) => a - b); 

const menor = numInt[0];        
const segundoMenor = numInt[1]; 
const maior = numInt[numInt.length - 1]; 

const amplitude = maior - segundoMenor;

console.log("A lista ordenada:", numInt);
console.log("O maior é:", maior);
console.log("O segundo menor é:", segundoMenor);
console.log("O resultado da amplitude é:", amplitude);