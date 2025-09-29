function matrizIdentidad(n) {
    const matriz = [];
  
    for (let i = 0; i < n; i++) {
      matriz[i] = [];
      for (let j = 0; j < n; j++) {
        matriz[i][j] = (i === j) ? 1 : 0;
      }
    }
  
    return matriz;
  }
  
  // Ejemplo:
  const n = 4;
  const identidad = matrizIdentidad(n);
  console.log(identidad);
  