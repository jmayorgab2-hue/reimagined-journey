//19. Mayores de edad en un arreglo • Entrada: [15, 22, 18, 30, 12] •
//Salida: "Mayores de edad: 3"

function mayoresDeEdad() {
  let anos = [15, 22, 18, 30, 12];
  let mayores = 0;
  for (let pos = 0; pos < anos.length; pos++) {
    if (anos[pos] >= 18) {
      mayores = mayores + 1;
    }
  }
  alert("Mayores de edad: " + mayores);
}

mayoresDeEdad()
