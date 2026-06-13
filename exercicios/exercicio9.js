function compactarTexto(texto) {
  if (texto.length === 0) return '';

  let resultado = '';
  let count = 1;

  for (let i = 1; i <= texto.length; i++) {
    if (texto[i] === texto[i - 1]) {
      count++;
    } else {
      resultado += texto[i - 1] + count;
      count = 1;
    }
  }

  return resultado;
}

console.log(compactarTexto('hhhhkktt'));
console.log(compactarTexto('aaabbcccc'));
