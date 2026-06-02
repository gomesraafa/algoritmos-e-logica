const readline = require('readline');

// Configuração para ler dados do terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite um número inteiro positivo: ', (resposta) => {
  let numeroInformado = parseInt(resposta);
  
  let soma = 0;
  let contador = 1;

  // Estrutura enquanto...faca (WHILE)
  while (contador <= numeroInformado) {
    soma = soma + contador; // Acumula o valor
    contador++;             // Incrementa o contador
  }

  console.log("A soma de todos os números de 1 até " + numeroInformado + " é: " + soma);

  rl.close(); // Encerra a leitura
});