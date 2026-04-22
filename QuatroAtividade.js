const letras = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
const vogais = ["a", "e", "i", "o", "u"];

for (let i = 0; i < letras.length; i++) {

    letras[i].toLowerCase();

    if (!vogais.includes(letras[i])) {

        console.log("As vogais são: "+letras[i]);

    }

}