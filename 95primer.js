function busquedaBinaria(arr, objetivo) {
    let izquierda = 0;
    let derecha = arr.length - 1;
  
    while (izquierda <= derecha) {
      const medio = Math.floor((izquierda + derecha) / 2);
  
      if (arr[medio] === objetivo) {
        return medio; // Elemento encontrado, devolver índice
      } else if (arr[medio] < objetivo) {
        izquierda = medio + 1;
      } else {
        derecha = medio - 1;
      }
    }
  
    return -1; // Elemento no encontrado
  }
  