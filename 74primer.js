function filtrarPorPropiedad(arr, propiedad, valor) {
    return arr.filter(item => item[propiedad] === valor);
  }
  
  const resultado = filtrarPorPropiedad(personas, "ciudad", "Madrid");
  console.log(resultado);
  