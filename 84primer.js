function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
  
  // Ejemplos:
  console.log(validarEmail("usuario@example.com"));  // true
  console.log(validarEmail("usuario.example.com"));  // false
  console.log(validarEmail("usuario@.com"));         // false
  console.log(validarEmail("usuario@dominio"));      // false
  