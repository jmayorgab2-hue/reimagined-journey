//15. Factorial de números en un arreglo • Entrada: [3, 5] • Salida: o
//3! = 6 o 5! = 120

function factorialesDeArreglo() {
  let elementos = [3, 5];
  for (let pos = 0; pos < elementos.length; pos++) {
    let producto = 1;
    for (let mult = 1; mult <= elementos[pos]; mult++) {
      producto = producto*mult;
    }
    alert("El factorial de " + elementos[pos] + " es " + producto);
  }
}

factorialesDeArreglo()

