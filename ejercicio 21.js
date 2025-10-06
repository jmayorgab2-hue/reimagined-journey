//21. Concatenar palabras de un arreglo • Entrada: ["Me", "gusta",
//"programar"] • Salida: "Me gusta programar"

function concatenarPalabras() {
  let pedazos = ["Me", "gusta", "programar"];
  let completo = "";
  for (let pos = 0; pos < pedazos.length; pos++) {
    completo = completo + pedazos[pos] + " ";
  }
  alert(completo);
}

concatenarPalabras()


