produtos = [25, 30, 15, 35, 40];

produtos.sort((a, b) => a - b)

console.log("Os preços em ordem crescente é: "+produtos);

let soma = 0;

for (let i = 0; i < produtos.length; i++) {

    soma += produtos[i];

}

console.log("O valor final é: "+soma)