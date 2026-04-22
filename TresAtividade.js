// const numInt = [10, 5, 12, 13, 14, 15];

// let menor = numInt[0]

// for (let i = 1; i < numInt.length; i++) {

//     if (numInt[i] < menor) {
//         menor = numInt[i];
//     }

// }

// console.log("O menor número é: "+menor);


const numInt = [10, 5, 12, 13, 14, 15];
numInt.sort((a, b) => a - b)
console.log("O menor número é: "+numInt[0]);
