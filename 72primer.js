function encontrarPares(array, objetivo) {
    const pares = [];
    const vistos = new Set();
  
    for (let num of array) {
      const complemento = objetivo - num;
      if (vistos.has(complemento)) {
        pares.push([complemento, num]);
      }
      vistos.add(num);
    }
  
    return pares;
  }
  
  const resultado = encontrarPares(array, objetivo);
  console.log("Pares que suman", objetivo, ":", resultado);
  // Salida: Pares que suman 7 : [ [ 2, 5 ], [ 4, 3 ] ]
  