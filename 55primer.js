// Array de ejemplo
const numeros = [4, 9, 1, 7, 3, 10, 5];

// Usamos Math.max y Math.min con el operador spread (...)
const maximo = Math.max(...numeros);
const minimo = Math.min(...numeros);

// Mostrar resultados
console.log("Valor máximo:", maximo);
console.log("Valor mínimo:", minimo);
