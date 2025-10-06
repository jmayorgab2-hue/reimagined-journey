//20. Buscar valor en un arreglo • Entrada: [4, 8, 15, 23], valor = 15
//• Salida: "El valor 15 sí existe en el arreglo."

function buscarValor() {
  let lista = [4, 8, 15, 23];
  let objetivo = parseInt(prompt("Ingresa el número que deseas buscar:"));
  let existe = false;
  for (let pos = 0; pos < lista.length; pos++) {
    elemento = lista[pos]
    if (elemento == objetivo) {
      existe = true;
      hallado = elemento;
    }
  }
  if (existe) {
    alert("El valor "+hallado+" sí existe en el arreglo.");
  } else {
    alert("El valor no existe en el arreglo.");
  }
}

buscarValor()
