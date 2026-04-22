const frase = "oi bom dia";
const listaPalavras = frase.split(" ");
let resultado = [];

for (let i = 0; i < listaPalavras.length; i++) {
  let palavraAtual = listaPalavras[i];

  let formatada = palavraAtual[0].toUpperCase() + palavraAtual.slice(1);

  resultado.push(formatada);
}

const fraseFinal = resultado.join(" ");

console.log(fraseFinal);
