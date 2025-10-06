//6. Reemplazo de caracteres Entrada: "Programador" Salida:
//"Pr#gramad#r"

function reemplazoCaracter() {
  let oracion = prompt("Ingrese un texto:");
  let aQuitar = prompt("Ingrese la letra que sea cambiar:");
  let aPoner = prompt("Ingrese que letra desea poner:");
  let resultado = "";
  for (let pos = 0; pos < oracion.length; pos++) {
    if (oracion[pos] == aQuitar) {
      resultado = resultado + aPoner;
    } else {
      resultado = resultado + oracion[pos];
    }
  }
  alert("Nuevo texto: " + resultado);
}

reemplazoCaracter()

