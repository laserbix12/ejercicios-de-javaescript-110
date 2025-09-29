function clasificarEdad(edad) {
    return edad < 0
      ? "Edad inválida"
      : edad <= 12
      ? "Niño"
      : edad <= 17
      ? "Adolescente"
      : edad <= 64
      ? "Adulto"
      : "Adulto mayor";
  }
  