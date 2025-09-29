// Array de ejemplo
const elementos = ["manzana", "banana", "manzana", "naranja", "banana", "manzana"];

// Objeto para guardar frecuencias
const frecuencia = {};

for (let i = 0; i < elementos.length; i++) {
  const elemento = elementos[i];
  
  if (frecuencia[elemento]) {
    frecuencia[elemento]++;
  } else {
    frecuencia[elemento] = 1;
  }
}

// Mostrar resultados
console.log("Frecuencia de elementos:");
console.log(frecuencia);
