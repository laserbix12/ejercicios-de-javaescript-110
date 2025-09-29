// Declaramos un array desordenado
let numeros = [5, 3, 8, 4, 2];

// Algoritmo de ordenamiento burbuja
for (let i = 0; i < numeros.length; i++) {
  for (let j = 0; j < numeros.length - 1; j++) {
    if (numeros[j] > numeros[j + 1]) {
      // Intercambiamos los elementos
      let temp = numeros[j];
      numeros[j] = numeros[j + 1];
      numeros[j + 1] = temp;
    }
  }
}

// Mostrar el array ordenado
console.log("Array ordenado:", numeros);
