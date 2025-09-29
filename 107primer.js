function esDiaLaboral(dia) {
    switch(dia.toLowerCase()) {
      case "lunes":
      case "martes":
      case "miércoles":
      case "miercoles":
      case "jueves":
      case "viernes":
        return "Laboral";
      case "sábado":
      case "sabado":
      case "domingo":
        return "Fin de semana";
      default:
        return "Día inválido";
    }
  }
  