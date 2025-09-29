function tipoTriangulo(a, b, c) {
    if (a + b <= c || a + c <= b || b + c <= a) return "No es triángulo válido";
  
    return a === b && b === c ? "Equilátero" :
           a === b || b === c || a === c ? "Isósceles" :
           "Escaleno";
  }
  