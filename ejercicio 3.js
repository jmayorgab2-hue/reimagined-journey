//3. Invertir un texto Entrada: "Quito" Salida: "otiuq"

function invertirTexto() {
  let mensaje = prompt("Ingresa un texto:");
  let alReves = "";
  for (let pos = mensaje.length-1; pos >= 0; pos--) {
    alReves = alReves + mensaje[pos];
  }
  alert("Texto invertido:"+alReves);
}

invertirTexto()
