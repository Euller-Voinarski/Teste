const fraseOriginal = "voce é legal e voce é bacana";
const palavras = fraseOriginal.split(" ");
const contagem = {};

for (let i = 0; i < palavras.length; i++) {
    let palavraAtual = palavras[i];

    if (contagem[palavraAtual]) {
        contagem[palavraAtual] += 1;
    } else {
        
        contagem[palavraAtual] = 1;
    }
}

console.log("Frequência das palavras:");
console.log(contagem);



