//23. Tabla de multiplicar de elementos • Entrada: [3, 5] • Salida: o
//Tabla de 3: 3, 6, 9, ..., 30 o Tabla de 5: 5, 10, 15, ..., 50

function tablasDeMultiplicar() {
  let bases = [3, 5];
  for (let pos = 0; pos < bases.length; pos++) {
    let resultado = "Tabla del "+bases[pos]+":\n";
    for (let vuelta = 1; vuelta <= 10; vuelta++) {
      resultado = resultado + bases[pos] + " x " + vuelta + " = " + (bases[pos] * vuelta) + "\n";
    }
    alert(resultado);
  }
}

tablasDeMultiplicar();
