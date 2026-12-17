const fs = require('fs');
const path = require('path');

const RUTA_JSON = path.join(__dirname, 'club.json');

// Lee club.json y devuelve todo su contenido como objeto
function obtenerDatos() {
  const contenido = fs.readFileSync(RUTA_JSON, 'utf-8');
  return JSON.parse(contenido);
}

// Devuelve solo los datos de la cabecera
function obtenerCabecera() {
  const { nombre, slogan, logo } = obtenerDatos();
  return { nombre, slogan, logo };
}

// Devuelve solo el array de tarjetas
function obtenerTarjetas() {
  return obtenerDatos().tarjetas;
}

module.exports = { obtenerDatos, obtenerCabecera, obtenerTarjetas };
