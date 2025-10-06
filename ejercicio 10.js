//10. Dividir oración en palabras Entrada: "Me gusta aprender
//programación" Salida:• Me • gusta • aprender • programación

function dividirOracion() {
  let linea = prompt("Ingresa una oración:");
  let termino = "";
  for (let pos = 0; pos < linea.length; pos++) {
    if (linea[pos] != " ") {
      termino = termino + linea[pos];
    } else {
      alert(termino);
      termino = "";
    }
  }
  alert(termino);
}

dividirOracion()
