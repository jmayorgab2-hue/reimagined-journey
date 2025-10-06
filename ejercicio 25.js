//25. Copiar pares a otro arreglo • Entrada: [3, 8, 11, 14, 25] •
//Salida: [8, 14]

function copiarPares() {
  let original = [3, 8, 11, 14, 25];
  let soloPares = [];
  for (let pos = 0; pos < original.length; pos++) {
    resto = original[pos] % 2;
    if (resto == 0) {
      soloPares[soloPares.length] = original[pos];
    }
  }
  let salida = "Números pares copiados:\n";
  for (let pos = 0; pos < soloPares.length; pos++) {
    salida = salida + soloPares[pos] + "\n";
  }
  alert(salida);
}

copiarPares()
