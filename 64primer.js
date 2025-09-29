// Unión sin elementos repetidos
function union(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
  }
  
  // Intersección (elementos comunes)
  function interseccion(arr1, arr2) {
    return arr1.filter(elemento => arr2.includes(elemento));
  }
  
  // Probar funciones
  const unionArray = union(arr1, arr2);
  const interseccionArray = interseccion(arr1, arr2);
  
  console.log("Unión:", unionArray);           // [1, 2, 3, 4, 5, 6]
  console.log("Intersección:", interseccionArray); // [3, 4]
  