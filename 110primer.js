function estadoAgua(temperatura) {
    if (temperatura <= 0) {
      return "Sólido (hielo)";
    } else if (temperatura < 100) {
      return "Líquido (agua)";
    } else {
      return "Gaseoso (vapor)";
    }
  }
  