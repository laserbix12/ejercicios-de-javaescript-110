const personas = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Luis", edad: 30 },
    { nombre: "Pedro", edad: 20 }
  ];
  
  // Obtener array con solo los nombres
  const nombres = personas.map(persona => persona.nombre);
  
  console.log(nombres); // ["Ana", "Luis", "Pedro"]
  