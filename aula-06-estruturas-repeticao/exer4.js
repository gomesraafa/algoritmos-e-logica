const input = require('readline-sync');

let senha;

// Estrutura repita...ate que (do...while)
do {
    // O programa executa isso primeiro
    senha = input.question("Digite a senha: ");

    if (senha !== "1234") {
        console.log("Senha incorreta! Tente novamente.");
    }

} while (senha !== "1234"); // Repete ENQUANTO a senha for diferente de "1234"

// Só chega aqui quando a condição do "while" for falsa (ou seja, quando a senha for "1234")
console.log("Acesso permitido!");