const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function pergunta(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

const time = [];

function adicionarJogador(nome, idade, posicao, pontuacao) {
  time.push({ nome, idade, posicao, pontuacao });
}

function buscarPorPosicao(posicao) {
  const resultado = time.filter(j => j.posicao.toLowerCase() === posicao.toLowerCase());
  if (resultado.length === 0) {
    console.log(`Nenhum jogador encontrado na posição "${posicao}".`);
  } else {
    resultado.forEach(j =>
      console.log(`Nome: ${j.nome} | Idade: ${j.idade} | Posição: ${j.posicao} | Pontuação: ${j.pontuacao}`)
    );
  }
  return resultado;
}

function listarTime() {
  if (time.length === 0) {
    console.log('Nenhum jogador cadastrado.');
    return;
  }
  time.forEach(j =>
    console.log(`Nome: ${j.nome} | Idade: ${j.idade} | Posição: ${j.posicao} | Pontuação: ${j.pontuacao}`)
  );
}

function calcularPontuacaoMedia() {
  if (time.length === 0) {
    console.log('Nenhum jogador cadastrado.');
    return 0;
  }
  const total = time.reduce((acc, j) => acc + j.pontuacao, 0);
  return total / time.length;
}

function exibirMenu() {
  console.log('\n=== Gerenciador de Time ===');
  console.log('1 - Adicionar jogador');
  console.log('2 - Buscar por posição');
  console.log('3 - Listar time');
  console.log('4 - Calcular pontuação média');
  console.log('5 - Sair');
}

async function main() {
  while (true) {
    exibirMenu();
    const opcao = await pergunta('\nEscolha uma opção: ');

    if (opcao === '1') {
      const nome = await pergunta('Nome: ');
      const idade = Number(await pergunta('Idade: '));
      const posicao = await pergunta('Posição: ');
      const pontuacao = Number(await pergunta('Pontuação: '));
      adicionarJogador(nome.trim(), idade, posicao.trim(), pontuacao);
      console.log('Jogador adicionado com sucesso!');
    } else if (opcao === '2') {
      const posicao = await pergunta('Digite a posição: ');
      buscarPorPosicao(posicao.trim());
    } else if (opcao === '3') {
      listarTime();
    } else if (opcao === '4') {
      const media = calcularPontuacaoMedia();
      if (time.length > 0) console.log(`Pontuação média do time: ${media.toFixed(2)}`);
    } else if (opcao === '5') {
      console.log('Encerrando o programa.');
      break;
    } else {
      console.log('Opção inválida. Tente novamente.');
    }
  }

  rl.close();
}

main();
