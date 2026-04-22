const numInt = [1, 1, 2, 3, 4, 4, 5];
let resultado = [];

for (let i = 0; i < numInt.length; i++) {
    const numeroAtual = numInt[i];

    if (numInt.indexOf(numeroAtual) === numInt.lastIndexOf(numeroAtual)) {

        resultado.push(numeroAtual);
        console.log("Os números que não estão repetidos são: "+ resultado);
    }

}

console.log("Os números que não estão repetidos são:"+ resultado);
