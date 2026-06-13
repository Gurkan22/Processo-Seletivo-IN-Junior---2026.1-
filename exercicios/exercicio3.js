const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function pergunta(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

function fatorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * fatorial(n - 1);
}

async function main() {
  while (true) {
    const input = await pergunta('Digite um número inteiro positivo: ');
    const n = Number(input);

    if (!Number.isInteger(n) || n < 0) {
      console.log('Entrada inválida. Digite um número inteiro positivo.');
      continue;
    }

    console.log(`${n}! = ${fatorial(n)}`);

    const resposta = await pergunta('Deseja calcular o fatorial de outro número? (S/N): ');
    if (resposta.toLowerCase() === 'n') break;
    if (resposta.toLowerCase() !== 's') {
      console.log('Resposta inválida. Digite "S" para sim ou "N" para não.');
      while (resposta.toLowerCase() !== 's' && resposta.toLowerCase() !== 'n') {
        const novaResposta = await pergunta('Deseja calcular o fatorial de outro número? (S/N): ');
        if (novaResposta.toLowerCase() === 'n') {
          console.log('Encerrando o programa.');
          rl.close();
          return;
        }
        if (novaResposta.toLowerCase() === 's') break;
        console.log('Resposta inválida. Digite "S" para sim ou "N" para não.');
      }  
    }
  }

  console.log('Encerrando o programa.');
  rl.close();
}

main();
