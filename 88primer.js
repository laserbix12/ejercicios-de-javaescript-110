function ordenarArray(arr, orden = "asc") {
    return arr.slice().sort((a, b) => {
      if (orden === "asc") return a > b ? 1 : -1;
      else return a < b ? 1 : -1;
    });
  }
  
  // Ejemplos:
  console.log(ordenarArray([5, 2, 9, 1], "asc"));  // [1, 2, 5, 9]
  console.log(ordenarArray([5, 2, 9, 1], "desc")); // [9, 5, 2, 1]
  