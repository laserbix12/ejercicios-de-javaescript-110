function encontrarFaltantes(arr) {
    const faltantes = [];
    const conjunto = new Set(arr);
  
    // Determinar rango mínimo y máximo del array
    const min = Math.min(...arr);
    const max = Math.max(...arr);
  
    for (let num = min; num <= max; num++) {
      if (!conjunto.has(num)) {
        faltantes.push(num);
      }
    }
  
    return faltantes;
  }
  
  const secuencia = [1, 2, 4, 6, 7, 9];
  console.log("Números faltantes:", encontrarFaltantes(secuencia)); // [3, 5, 8]
  