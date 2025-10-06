//9. Contar apariciones de un carácter elegido Entrada: Texto: "Examen
//de programación", Carácter: "m" Salida: "La letra 'm' aparece 3
//veces."

function contarCaracter() {
  let parrafo = prompt("Ingresa un texto:");
  let caracter = prompt("Ingresa la letra que deseas contar:");
  let cantidad = 0;
  for (let pos = 0; pos < parrafo.length; pos++) {
    if (parrafo[pos] == caracter) {
      cantidad = cantidad+1;
    }
  }
  alert("La letra "+caracter+" aparece "+cantidad+" veces.");
}

contarCaracter()
