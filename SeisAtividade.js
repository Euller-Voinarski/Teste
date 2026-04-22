const numImpares = [1, 2, 3, 4, 5];
let somar = 0;

for (let i = 0; i < numImpares.length; i++) {
  if (numImpares[i] % 2 !== 0) {
    somar += numImpares[i];
  }
}

console.log("A soma dos números ímpares é: " + somar);
