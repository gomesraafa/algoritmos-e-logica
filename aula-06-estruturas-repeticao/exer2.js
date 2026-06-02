const input = require('readline-sync'); // Importa a biblioteca

// Agora use input.questionInt para números inteiros
let numeroInformado = input.questionInt("Digite um numero inteiro positivo: ");

let soma = 0;
let contador = 1;

while (contador <= numeroInformado) {
    soma += contador;
    contador++;
}

console.log("O resultado da soma e: " + soma);