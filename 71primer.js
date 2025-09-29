function subarrayMaximo(arr) {
    let maxActual = arr[0];
    let maxGlobal = arr[0];
    let inicio = 0, fin = 0, tempInicio = 0;
  
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > maxActual + arr[i]) {
        maxActual = arr[i];
        tempInicio = i;
      } else {
        maxActual += arr[i];
      }
  
      if (maxActual > maxGlobal) {
        maxGlobal = maxActual;
        inicio = tempInicio;
        fin = i;
      }
    }
  
    return {
      sumaMaxima: maxGlobal,
      subarray: arr.slice(inicio, fin + 1)
    };
  }
  
  // Ejemplo:
  const array = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  const resultado = subarrayMaximo(array);
  
  console.log("Suma máxima:", resultado.sumaMaxima);     // 6
  console.log("Subarray máximo:", resultado.subarray);    // [4, -1, 2, 1]
  