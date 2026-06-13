const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function pergunta(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

async function main() {
  const a = parseFloat((await pergunta('Digite o coeficiente a: ')).replace(',', '.'));
  const b = parseFloat((await pergunta('Digite o coeficiente b: ')).replace(',', '.'));
  const c = parseFloat((await pergunta('Digite o coeficiente c: ')).replace(',', '.'));

  if (a === 0) {
    console.log('O coeficiente "a" não pode ser zero em uma equação quadrática.');
    rl.close();
    return;
  }

  const delta = b * b - 4 * a * c;
  console.log(`\nDiscriminante (Δ): ${delta}`);

  if (delta > 0) {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    console.log('A equação possui duas raízes reais e distintas:');
    console.log(`x1 = ${x1.toFixed(4)}`);
    console.log(`x2 = ${x2.toFixed(4)}`);
  } else if (delta === 0) {
    const x = -b / (2 * a);
    console.log('A equação possui uma raiz real (raiz dupla):');
    console.log(`x = ${x.toFixed(4)}`);
  } else {
    console.log('A equação não possui raízes reais.');
  }

  rl.close();
}

main();
