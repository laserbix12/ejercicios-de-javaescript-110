function lanzarDados(cantidad = 1, caras = 6) {
    const resultados = [];
  
    for (let i = 0; i < cantidad; i++) {
      resultados.push(lanzarDado(caras));
    }
  
    const suma = resultados.reduce((acc, val) => acc + val, 0);
    return { resultados, suma };
  }
  