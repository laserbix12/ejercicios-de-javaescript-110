function matrizTranspuesta(matriz) {
    const filas = matriz.length;
    const columnas = matriz[0].length;
    const transpuesta = [];
  
    for (let i = 0; i < columnas; i++) {
      transpuesta[i] = [];
      for (let j = 0; j < filas; j++) {
        transpuesta[i][j] = matriz[j][i];
      }
    }
  
    return transpuesta;
  }
  
  // Ejemplo:
  const matriz = [
    [1, 2, 3],
    [4, 5, 6]
  ];
  
  const resultado = matrizTranspuesta(matriz);
  console.log("Matriz transpuesta:");
  console.log(resultado);
  