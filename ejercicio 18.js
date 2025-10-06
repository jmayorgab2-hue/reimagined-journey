//18. Contar impares en un arreglo • Entrada: [2, 5, 7, 8, 10] •
//Salida: "Cantidad de impares: 2"

function contarImpares() {
  let valores = [2, 5, 7, 8, 10];
  let cuantos = 0;
  for (let pos = 0; pos < valores.length; pos++) {
    valor = valores[pos];
    resto = valor % 2;
    if (resto != 0) {
      cuantos = cuantos + 1;
    }
  }
  alert("Cantidad de impares: " + cuantos);
}

contarImpares()
