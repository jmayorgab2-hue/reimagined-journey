//24. Factorial de cada número en un arreglo • Entrada: [4, 6] •
//Salida: [24, 720]

function factorialesEnArreglo() {
  let origen = [4, 6];
  let destino = [];
  for (let pos = 0; pos < origen.length; pos++) {
    let cifra = origen[pos];
    let producto = 1;
    for (let vuelta = 1; vuelta <= cifra; vuelta++) {
      producto = producto * vuelta;
    }
    destino[pos] = producto;
  }
  let salida = "Factoriales:\n";
  for (let pos = 0; pos < destino.length; pos++) {
    salida = salida + "El factorial de " + origen[pos] + " es " + destino[pos] + "\n";
  }
  alert(salida);
}

debugger;

factorialesEnArreglo()
