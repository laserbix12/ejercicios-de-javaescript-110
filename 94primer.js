function cifradoCesar(texto, desplazamiento) {
    const resultado = [];
  
    for (let i = 0; i < texto.length; i++) {
      const char = texto[i];
  
      // Mayúsculas
      if (char >= 'A' && char <= 'Z') {
        const codigo = ((char.charCodeAt(0) - 65 + desplazamiento) % 26) + 65;
        resultado.push(String.fromCharCode(codigo));
      }
      // Minúsculas
      else if (char >= 'a' && char <= 'z') {
        const codigo = ((char.charCodeAt(0) - 97 + desplazamiento) % 26) + 97;
        resultado.push(String.fromCharCode(codigo));
      }
      // Otros caracteres (espacios, signos, números, etc.)
      else {
        resultado.push(char);
      }
    }
  
    return resultado.join('');
  }
  