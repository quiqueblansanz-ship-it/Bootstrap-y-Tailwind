const express = require('express');
const path = require('path');
const { obtenerCabecera, obtenerTarjetas } = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/bootstrap', (req, res) => {
  res.render('bootstrap', {
    cabecera: obtenerCabecera(),
    tarjetas: obtenerTarjetas()
  });
});

app.get('/tailwind', (req, res) => {
  res.render('tailwind', {
    cabecera: obtenerCabecera(),
    tarjetas: obtenerTarjetas()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}/bootstrap y http://localhost:${PORT}/tailwind`);
});