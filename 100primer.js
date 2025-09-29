// Usuarios simulados (normalmente estarían en base de datos)
const usuarios = [
    { username: "admin", password: "12345" },
    { username: "usuario", password: "abcde" },
  ];
  
  // Función para validar login
  function login(usuarioInput, passwordInput) {
    // Buscar usuario
    const usuarioEncontrado = usuarios.find(
      (u) => u.username === usuarioInput && u.password === passwordInput
    );
  
    if (usuarioEncontrado) {
      return "✅ Login exitoso. ¡Bienvenido " + usuarioInput + "!";
    } else {
      return "❌ Usuario o contraseña incorrectos.";
    }
  }
  