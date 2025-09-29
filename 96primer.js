// Simulador de sistema de archivos
const sistemaArchivos = {};

// Crear archivo
function crearArchivo(nombre) {
  if (sistemaArchivos[nombre]) {
    console.log(`⚠️ El archivo "${nombre}" ya existe.`);
  } else {
    sistemaArchivos[nombre] = "";
    console.log(`✅ Archivo "${nombre}" creado.`);
  }
}

// Escribir contenido en archivo
function escribirArchivo(nombre, contenido) {
  if (sistemaArchivos[nombre] !== undefined) {
    sistemaArchivos[nombre] = contenido;
    console.log(`✍️ Se escribió en "${nombre}".`);
  } else {
    console.log(`❌ El archivo "${nombre}" no existe.`);
  }
}

// Leer contenido
fun
