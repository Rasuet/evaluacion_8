const express = require('express');
const path = require('path');
const mongoose = require('mongoose'); // Lo importamos para cumplir con los requisitos

const app = express();
// Usar process.env.PORT es obligatorio para que Heroku asigne el puerto correctamente
const PORT = process.env.PORT || 3000; 

// Paso 6: Petición GET para la página de inicio
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Paso 6: Petición GET para la segunda página
app.get('/pagina2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pagina2.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});