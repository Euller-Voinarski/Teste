let resultado = "";

const frase = "As aulas são legais"; 

for (let i = 0; i < frase.length; i++) {
    
    if (frase[i] !== " ") {
        resultado += frase[i];
    }
}


console.log("A frase sem espaços é: " + resultado);

