//12. Suma de divisores en un arreglo • Entrada: [6, 12] • Salida: o
//Suma divisores de 6 = 12 o Suma divisores de 12 = 28

function sumaDivisoresArr() {
  let lista = [6, 12];
  for (let pos = 0; pos < lista.length; pos++) {
    let total = 0;
    for (let div = 1; div <= lista[pos]; div++) {
      resto = lista[pos] % div;
      if (resto == 0) {
        total = total + div;
      }
    }
    alert("Suma de divisores de " + lista[pos] + " = " + total);
  }
}

sumaDivisoresArr()

