const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function pergunta(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

const fila = [];

function exibirMenu() {
  console.log('\n=== Central de Atendimento ===');
  if (fila.length === 0) {
    console.log('Nenhum cliente na fila.');
  } else {
    console.log('Clientes na fila:');
    fila.forEach((nome, i) => console.log(`  ${i + 1}º ${nome}`));
  }
  console.log('\n1 - Novo Cliente');
  console.log('2 - Atender Cliente');
  console.log('3 - Sair');
}

async function main() {
  while (true) {
    exibirMenu();
    const opcao = await pergunta('\nEscolha uma opção: ');

    if (opcao === '1') {
      const nome = await pergunta('Nome do cliente: ');
      fila.push(nome.trim());
      console.log(`${nome.trim()} adicionado à fila.`);
    } else if (opcao === '2') {
      if (fila.length === 0) {
        console.log('Não há clientes na fila.');
      } else {
        const atendido = fila.shift();
        console.log(`Atendendo: ${atendido}`);
      }
    } else if (opcao === '3') {
      console.log('Encerrando o programa.');
      break;
    } else {
      console.log('Opção inválida. Tente novamente.');
    }
  }

  rl.close();
}

main();
