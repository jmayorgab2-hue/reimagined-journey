//2. Contar apariciones de una letra específica Entrada: "Me encanta el
//café" Salida: "La letra 'e' aparece 4 veces."

function contarApariciones() {
  let frase = prompt("Ingresa un texto:");
  let simbolo = prompt("Ingresa la letra que deseas contar:");
  let veces = 0;
  for (let pos = 0; pos < frase.length; pos++) {
    if (frase[pos] == simbolo) {
      veces = veces + 1;
    }
  }
  alert("La letra " + simbolo + " aparece " + veces + " veces.");
}

contarApariciones()
