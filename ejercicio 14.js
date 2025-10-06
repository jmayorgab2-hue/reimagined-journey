//14. Números primos en un arreglo • Entrada: [7, 8, 13] • Salida:
//"Números primos: 7, 13"

function numerosPrimos() {
  let datos = [7, 8, 13];
  for (let pos = 0; pos < datos.length; pos++) {
    let cuantos = 0;
    for (let div = 1; div <= datos[pos]; div++) {
      resto = datos[pos] % div;
      if (resto == 0) {
        cuantos = cuantos + 1;
      }
    }
    if (cuantos == 2) {
      alert(datos[pos] + " es primo.");
    }
  }
}

numerosPrimos()

