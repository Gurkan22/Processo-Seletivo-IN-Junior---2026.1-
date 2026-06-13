const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Digite o valor em reais (R$): ', (input) => {
  const reais = parseFloat(input.replace(',', '.'));

  if (isNaN(reais)) {
    console.log('Valor inválido.');
    rl.close();
    return;
  }

  const dolar = reais / 5.70;
  const euro = reais / 6.10;

  console.log(`\nValor em reais: R$ ${reais.toFixed(2)}`);
  console.log(`Valor em dólar: US$ ${dolar.toFixed(2)}`);
  console.log(`Valor em euro: € ${euro.toFixed(2)}`);

  rl.close();
});
