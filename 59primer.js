// Límite superior
const limite = 10000;

// Función para verificar si un número es perfecto
function esPerfecto(num) {
  let suma = 0;

  for (let i = 1; i < num; i++) {
    if (num % i === 0) {
      suma += i;
    }
  }

  return suma === num;
}

// Buscar números perfectos hasta el límite
console.log(`Números perfectos hasta ${limite}:`);
for (let i = 2; i <= limite; i++) {
  if (esPerfecto(i)) {
    console.log(i);
  }
}
