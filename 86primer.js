function contarPalabras(texto) {
    // Eliminar espacios al inicio y al final, y separar por espacios múltiples
    const palabras = texto.trim().split(/\s+/);
  
    // Si el texto está vacío, devolver 0
    if (palabras[0] === "") {
      return 0;
    }
  
    return palabras.length;
  }
  
  // Ejemplos:
  console.log(contarPalabras("Hola, ¿cómo estás?"));     // 3
  console.log(contarPalabras("  Esto   es un   ejemplo ")); // 4
  console.log(contarPalabras(""));                        // 0
  