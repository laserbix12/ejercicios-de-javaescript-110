function rotarMatriz90(matriz) {
    const n = matriz.length;
    const resultado = [];
  
    for (let i = 0; i < n; i++) {
      resultado[i] = [];
      for (let j = 0; j < n; j++) {
        resultado[i][j] = matriz[n - j - 1][i];
      }
    }
  
    return resultado;
  }
  
  const matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];
  
  const rotada = rotarMatriz90(matriz);
  console.log(rotada);
  