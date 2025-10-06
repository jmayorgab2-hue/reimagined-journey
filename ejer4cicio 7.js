//7. Palabra palíndroma Entrada: "radar" Salida: "La palabra
//'radar' es un palíndromo."

function esPalindromo() {
  let termino = prompt("Ingresa una palabra:");
  let vuelta = "";
  for (let pos = termino.length - 1; pos >= 0; pos--) {
    vuelta = vuelta+termino[pos];
  }
  if (termino == vuelta) {
    alert("La palabra es palíndroma.");
  } else {
    alert("La palabra no es palíndroma.");
  }
}

esPalindromo()

