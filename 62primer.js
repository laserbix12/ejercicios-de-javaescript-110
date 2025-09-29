const array = [1, 2, 2, 3, 4, 4, 5];

// Contar ocurrencias de cada elemento
const contador = {};

for (let i = 0; i < array.length; i++) {
  const elemento = array[i];
  contador[elemento] = (contador[elemento] || 0) + 1;
}

// Filtrar los que aparecen solo una vez
const unicos = [];

for (let clave in contador) {
  if (contador[clave] === 1) {
    unicos.push(Number(clave)); // Convertir clave a número (opcional)
  }
}

console.log("Elementos únicos:", unicos);
