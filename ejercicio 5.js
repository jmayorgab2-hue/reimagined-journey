//5. Iniciales de un nombre completo Entrada: "Ana María Torres"
//Salida: "A.M.T."

function iniciales() {
  let nombreCompleto = prompt("Ingrese tu nombre completo:");
  let letrasIniciales = nombreCompleto[0];
  for (let pos = 0; pos < nombreCompleto.length; pos++) {
    if (nombreCompleto[pos] == " ") {
      letrasIniciales = letrasIniciales+nombreCompleto[pos + 1];
    }
  }
  alert("Iniciales: "+letrasIniciales);
}

iniciales()

