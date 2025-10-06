//Bloque 2: Ejercicios con Arreglos (16 ejercicios)

//Arreglos con propiedades numéricas (6 ejercicios)

//11. Divisores de números en un arreglo Entrada: [6, 10] Salida: o
//Divisores de 6: 1, 2, 3, 6 o Divisores de 10: 1, 2, 5, 10

function divisoresDeArreglo() {
  let valores = [6, 10];
  for (let pos = 0; pos < valores.length; pos++) {
    let valor = valores[pos];
    alert("Divisores de "+valor+":");
    for (let div = 1; div <= valor; div++) {
      resto = valor%div;
      if (resto == 0) {
        alert(div);
      }
    }
  }
}

divisoresDeArreglo()
