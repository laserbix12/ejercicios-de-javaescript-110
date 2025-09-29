function esBisiesto(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0) 
      ? "Es bisiesto" 
      : "No es bisiesto";
  }
  