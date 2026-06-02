const input = require('readline-sync');

let soma = 0;
let contador = 0;
let nota;

// Solicita a primeira nota antes de entrar no loop
nota = input.questionFloat("Digite a nota do aluno (ou -1 para encerrar): ");

// Estrutura enquanto...faca (WHILE)
while (nota !== -1) {
    soma += nota;      // Acumula a nota na variável soma
    contador++;        // Incrementa a quantidade de alunos
    
    // Solicita a próxima nota dentro do loop
    nota = input.questionFloat("Digite a proxima nota (ou -1 para encerrar): ");
}

// Verifica se algum aluno foi registrado para evitar divisão por zero
if (contador > 0) {
    let media = soma / contador;
    console.log("----------------------------");
    console.log("Quantidade de alunos: " + contador);
    console.log("A media final da turma e: " + media.toFixed(2));
} else {
    console.log("Nenhuma nota valida foi digitada.");
}