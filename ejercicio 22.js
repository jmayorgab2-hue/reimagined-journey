//22. Cubo de elementos de un arreglo • Entrada: [2, 3, 4] • Salida:
//[8, 27, 64]

function cuboElementos() {
  let cantidades = [2, 3, 4];
  for (let pos = 0; pos < cantidades.length; pos++) {
    let elevado = cantidades[pos] * cantidades[pos] * cantidades[pos];
    alert("Cubo de " + cantidades[pos] + " = " + elevado);
  }
}

cuboElementos()
