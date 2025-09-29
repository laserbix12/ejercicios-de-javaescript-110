function combinarArraysOrdenados(arr1, arr2) {
    const resultado = [];
    let i = 0; // índice para arr1
    let j = 0; // índice para arr2
  
    // Mientras haya elementos en ambos arrays
    while (i < arr1.length && j < arr2.length) {
      if (arr1[i] < arr2[j]) {
        resultado.push(arr1[i]);
        i++;
      } else {
        resultado.push(arr2[j]);
        j++;
      }
    }
  
    // Agregar elementos restantes de arr1
    while (i < arr1.length) {
      resultado.push(arr1[i]);
      i++;
    }
  
    // Agregar elementos restantes de arr2
    while (j < arr2.length) {
      resultado.push(arr2[j]);
      j++;
    }
  
    return resultado;
  }
  
  // Ejemplo:
  const combinado = combinarArraysOrdenados(arr1, arr2);
  console.log(combinado); // [1, 2, 3, 4, 5, 6, 7, 8, 10]
  