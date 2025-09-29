// Declaramos el array
const frutas = ["manzana", "banana", "pera", "naranja", "uva"];

// Elemento que queremos buscar
const elementoBuscado = "pera";

// Usamos indexOf para buscar el índice del elemento
const indice = frutas.indexOf(elementoBuscado);

// Verificamos si se encontró
if (indice !== -1) {
  console.log(`Elemento encontrado en la posición ${indice}`);
} else {
  console.log("Elemento no encontrado en el array");
}
