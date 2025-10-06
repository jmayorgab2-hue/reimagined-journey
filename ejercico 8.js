//8. Frase con mayor cantidad de caracteres Entrada: "Me gusta el
//fútbol" y "Prefiero el baloncesto" Salida: "La frase 'Prefiero el
//baloncesto' tiene más caracteres."

function fraseMayor() {
  let lineaUno = prompt("Ingresa la primera frase:");
  let lineaDos = prompt("Ingresa la segunda frase:");
  if (lineaUno.length > lineaDos.length) {
    alert("La primera frase es más larga.");
  } else if (lineaDos.length > lineaUno.length) {
    alert("La segunda frase es más larga.");
  } else {
    alert("Las dos frases tienen la misma cantidad de letras.");
  }
}

fraseMayor()

