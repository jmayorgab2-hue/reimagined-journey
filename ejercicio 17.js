//Arreglos clásicos de práctica (10 ejercicios)

//17. Promedio de un arreglo • Entrada: [5, 7, 9, 3, 6] • Salida: "El
//promedio es 6."

function promedio() {
  let datos = [5, 7, 9, 3, 6];
  let total = 0;
  for (let pos = 0; pos < datos.length; pos++) {
    total = total + datos[pos];
  }
  media = total / datos.length;
  alert("El promedio es " + media);
}

promedio()
