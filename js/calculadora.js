function obtenerValores() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  return { n1, n2 };
}

function mostrarResultado(texto) {
  document.getElementById("resultado").innerText = "Resultado: " + texto;
}

function validar(n1, n2) {
  if (isNaN(n1) || isNaN(n2)) {
    mostrarResultado("Ingrese ambos numeros");
    return false;
  }
  return true;
}

function sumar() {
  const { n1, n2 } = obtenerValores();
  if (validar(n1, n2)) mostrarResultado(n1 + n2);
}

function restar() {
  const { n1, n2 } = obtenerValores();
  if (validar(n1, n2)) mostrarResultado(n1 - n2);
}

function multiplicar() {
  const { n1, n2 } = obtenerValores();
  if (validar(n1, n2)) mostrarResultado(n1 * n2);
}

function dividir() {
  const { n1, n2 } = obtenerValores();
  if (!validar(n1, n2)) return;
  if (n2 === 0) {
    mostrarResultado("No se puede dividir por cero");
  } else {
    mostrarResultado(n1 / n2);
  }
}
