const personas = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Luis", edad: 30 },
    { nombre: "Pedro", edad: 20 }
  ];
  
  const sumaEdades = personas.reduce((acum, persona) => acum + persona.edad, 0);
  
  console.log(sumaEdades); // 75
  