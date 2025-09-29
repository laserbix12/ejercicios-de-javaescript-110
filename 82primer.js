// Funciones para cada operación
function sumar(a, b) {
    return a + b;
  }
  
  function restar(a, b) {
    return a - b;
  }
  
  function multiplicar(a, b) {
    return a * b;
  }
  
  function dividir(a, b) {
    if (b === 0) {
      return "Error: División por cero";
    }
    return a / b;
  }
  
  // Función calculadora que recibe dos números y una operación
  function calculadora(a, b, operacion) {
    switch (operacion) {
      case "sumar":
        return sumar(a, b);
      case "restar":
        return restar(a, b);
      case "multiplicar":
        return multiplicar(a, b);
      case "dividir":
        return dividir(a, b);
      default:
        return "Operación no válida";
    }
  }
  
  // Ejemplos de uso:
  console.log(calculadora(10, 5, "sumar"));       // 15
  console.log(calculadora(10, 5, "restar"));      // 5
  console.log(calculadora(10, 5, "multiplicar")); // 50
  console.log(calculadora(10, 0, "dividir"));     // Error: División por cero
  