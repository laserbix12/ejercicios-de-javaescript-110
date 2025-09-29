function formatearFecha(fecha, formato = "DD/MM/YYYY") {
    const d = new Date(fecha);
  
    if (isNaN(d)) {
      return "Fecha inválida";
    }
  
    const dia = String(d.getDate()).padStart(2, '0');
    const mes = String(d.getMonth() + 1).padStart(2, '0'); // Mes inicia en 0
    const anio = d.getFullYear();
  
    switch (formato) {
      case "DD/MM/YYYY":
        return `${dia}/${mes}/${anio}`;
      case "YYYY-MM-DD":
        return `${anio}-${mes}-${dia}`;
      case "MM-DD-YYYY":
        return `${mes}-${dia}-${anio}`;
      default:
        return "Formato no soportado";
    }
  }
  
  // Ejemplos:
  console.log(formatearFecha("2025-09-28"));           // 28/09/2025
  console.log(formatearFecha("2025-09-28", "YYYY-MM-DD")); // 2025-09-28
  console.log(formatearFecha(new Date(), "MM-DD-YYYY"));   // Ej: 09-28-2025
  