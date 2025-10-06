//4. Comparar longitudes de cadenas Entrada: "García" y "Pérez"
//Salida: "El apellido 'García' tiene más letras."

function compararLongitud() {
  let primero = prompt("Ingrese el primer apellido:");
  let segundo = prompt("Ingrese el segundo apellido:");
  if (primero.length > segundo.length) {
    alert("El apellido "+primero+" tiene más letras.");
  } else if (segundo.length > primero.length) {
    alert("El apellido "+segundo+" tiene más letras.");
  } else {
    alert("Ambos tienen la misma cantidad de letras.");
  }
}

compararLongitud()

