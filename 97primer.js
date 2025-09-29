const CalculadoraCientifica = {
    // Trigonometría (en radianes)
    seno: (x) => Math.sin(x),
    coseno: (x) => Math.cos(x),
    tangente: (x) => Math.tan(x),
  
    // Logaritmos
    log10: (x) => Math.log10(x),
    logNatural: (x) => Math.log(x),
  
    // Potencias y raíces
    potencia: (base, exponente) => Math.pow(base, exponente),
    raizCuadrada: (x) => Math.sqrt(x),
  
    // Constantes
    pi: Math.PI,
    e: Math.E,
  
    // Conversión
    gradosARadianes: (grados) => grados * (Math.PI / 180),
    radianesAGrados: (radianes) => radianes * (180 / Math.PI),
  };
  