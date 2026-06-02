const input = require('readline-sync');

// Solicita o número para a tabuada
let num = input.questionInt("Digite um numero para ver sua tabuada: ");

console.log("----------------------------");
console.log("Tabuada do " + num + ":");

// Estrutura para...faça (FOR)
// i começa em 1; repete enquanto for menor ou igual a 10; aumenta 1 a cada volta
for (let i = 1; i <= 10; i++) {
    let resultado = num * i;
    
    // Exibe no formato: 5 x 1 = 5
    console.log(num + " x " + i + " = " + resultado);
}

console.log("----------------------------");