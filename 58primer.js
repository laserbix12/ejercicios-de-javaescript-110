// Cantidad de números a generar
const n = 10;

// Array que almacenará la serie
const fibonacci = [0, 1];

// Generar la serie hasta n elementos
for (let i = 2; i < n; i++) {
  fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}

// Mostrar el resultado
console.log("Serie Fibonacci:", fibonacci);
