const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Digite uma frase: ', (frase) => {
  const normalizada = frase.toLowerCase().split(' ').join('');
  const invertida = normalizada.split('').reverse().join('');

  if (normalizada === invertida) {
    console.log(`"${frase}" é um palíndromo!`);
  } else {
    console.log(`"${frase}" não é um palíndromo.`);
  }

  rl.close();
});
