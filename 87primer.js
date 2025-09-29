function fibonacci(n) {
    if (n < 0) return null; // Caso inválido
    if (n === 0) return 0;  // Caso base 0
    if (n === 1) return 1;  // Caso base 1
  
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  
  // Ejemplos:
  console.log(fibonacci(0));  // 0
  console.log(fibonacci(1));  // 1
  console.log(fibonacci(5));  // 5
  console.log(fibonacci(10)); // 55
  