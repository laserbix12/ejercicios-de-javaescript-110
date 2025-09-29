function generarContrasena(longitud = 12) {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]|:;<>,.?/";
    let contrasena = "";
  
    for (let i = 0; i < longitud; i++) {
      const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
      contrasena += caracteres.charAt(indiceAleatorio);
    }
  
    return contrasena;
  }
  
  // Ejemplo:
  console.log(generarContrasena());        // Contraseña de 12 caracteres
  console.log(generarContrasena(16));      // Contraseña de 16 caracteres
  