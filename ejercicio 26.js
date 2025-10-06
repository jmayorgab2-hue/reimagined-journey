//26. Suma de dos arreglos en un tercero • Entrada: A = [2, 4, 6], B =
//[1, 3, 5] • Salida: C = [3, 7, 11]

function sumaArreglos() {
  let primero = [2, 4, 6];
  let segundo = [1, 3, 5];
  let resultado = [];
  for (let pos = 0; pos < primero.length; pos++) {
    resultado[pos] = primero[pos] + segundo[pos];
  }
  let salida = "Suma de los dos arreglos:\n";
  for (let pos = 0; pos < resultado.length; pos++) {
    salida = salida + "Posición " + pos + ": " + resultado[pos] + "\n";
  }
  alert(salida)
}

sumaArreglos()

