function rotarArray(arr, k) {
    const n = arr.length;
    k = k % n; // Para casos donde k > n
  
    // Tomar los últimos k elementos y ponerlos al principio
    const rotado = arr.slice(-k).concat(arr.slice(0, n - k));
  
    return rotado;
  }
  
  // Ejemplo:
  const array = [1, 2, 3, 4, 5];
  const k = 2;
  
  const resultado = rotarArray(array, k);
  console.log(resultado); // [4, 5, 1, 2, 3]
  