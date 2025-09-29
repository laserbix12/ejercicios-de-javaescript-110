const arrayOriginal = [1, 2, 3, 4, 5];

// Usamos slice() para clonar y reverse() para invertir
const arrayInvertido = arrayOriginal.slice().reverse();

console.log("Original:", arrayOriginal);      // [1, 2, 3, 4, 5]
console.log("Invertido:", arrayInvertido);    // [5, 4, 3, 2, 1]
