//16. Invertir números en un arreglo • Entrada: [123, 450] • Salida:
//[321, 54]

function invertirNumerosArr() {
  let cantidades = [123, 450];
  for (let pos = 0; pos < cantidades.length; pos++) {
    let cadena = "" + cantidades[pos];
    let reversa = "";
    for (let lugar = cadena.length-1; lugar >= 0; lugar--) {
      reversa = reversa+cadena[lugar];
    }
    alert("Invertido: "+reversa);
  }
}

invertirNumerosArr();
