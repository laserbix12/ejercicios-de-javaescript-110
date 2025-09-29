function buscarYReemplazar(arr, buscar, reemplazar) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === buscar) {
        arr[i] = reemplazar;
      }
    }
    return arr;
  }
  
  const resultado = buscarYReemplazar(array, valorBuscar, valorReemplazar);
  console.log(resultado); // [1, 99, 3, 99, 4, 99]
  