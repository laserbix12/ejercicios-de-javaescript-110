function descuentoPorEdad(edad) {
    return edad < 0
      ? "Edad inválida"
      : edad < 12
      ? "Descuento: 50%"
      : edad <= 18
      ? "Descuento: 25%"
      : edad > 65
      ? "Descuento: 30%"
      : "Sin descuento";
  }
  