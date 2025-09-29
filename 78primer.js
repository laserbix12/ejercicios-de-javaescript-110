function esMatrizSimetrica(matriz) {
    const n = matriz.length;
  
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (matriz[i][j] !== matriz[j][i]) {
          return false;
        }
      }
    }
    return true;
  }
  
  // Ejemplo:
  const matriz1 = [
    [1, 2, 3],
    [2, 5, 6],
    [3, 6, 9]
  ];
  
  const matriz2 = [
    [1, 0, 3],
    [2, 5, 6],
    [3, 6, 9]
  ];
  
  console.log(esMatrizSimetrica(matriz1)); // true
  console.log(esMatrizSimetrica(matriz2)); // false
  