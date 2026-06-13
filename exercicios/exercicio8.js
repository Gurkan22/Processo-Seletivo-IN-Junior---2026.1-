const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function pergunta(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

async function analisarConsumo(consumos) {
  const limiteStr = await pergunta('Digite o limite máximo de consumo para a categoria "Econômico" (kWh): ');
  const limite = parseFloat(limiteStr.replace(',', '.'));

  const classificacoes = consumos.map((consumo, i) => {
    let categoria;
    if (consumo < limite) {
      categoria = 'Econômico';
    } else if (consumo === limite) {
      categoria = 'No Limite';
    } else {
      categoria = 'Acha que é sócio da Enel';
    }
    console.log(`Aparelho ${i + 1}: ${categoria}`);
    return categoria;
  });

  rl.close();
  return classificacoes;
}

const consumos = [50, 150, 200, 80, 300, 120];
analisarConsumo(consumos);
