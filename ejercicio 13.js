//13. Números perfectos en un arreglo • Entrada: [6, 10, 28] • Salida:
//"Números perfectos: 6, 28"

function numerosPerfectos() {
  let cifras = [6, 10, 28];
  for (let pos = 0; pos < cifras.length; pos++) {
    let acumulado = 0;
    for (let div = 1; div < cifras[pos]; div++) {
      resto = cifras[pos] % div;
      if (resto == 0) {
        acumulado = acumulado + div;
      }
    }
    if (acumulado == cifras[pos]) {
      alert(cifras[pos] + " es perfecto.");
    }
  }
}

numerosPerfectos()

