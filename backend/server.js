const express = require('express');
const app = express();
// El puerto 3000 es el puerto interno del contenedor del Backend
const port = 3000; 

// --- 1. REFUERZO DE CORS (Cross-Origin Resource Sharing) ---
// Este middleware se ejecuta antes de cualquier ruta y agrega los encabezados
// necesarios para que el navegador del Frontend acepte la respuesta.
app.use((req, res, next) => {
  // Permite que CUALQUIER origen ('*') acceda a este recurso.
  res.header('Access-Control-Allow-Origin', '*'); 
  
  // Permite los métodos GET, y también OPTIONS (que los navegadores usan para pre-vuelo de CORS).
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS'); 
  
  // Permite los encabezados comunes necesarios.
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept'); 
  
  // Si la solicitud es un OPTIONS (pre-vuelo), respondemos inmediatamente con 200 OK
  if ('OPTIONS' === req.method) {
    res.sendStatus(200);
  } else {
    next();
  }
});

// --- 2. RUTA DE LA API ---
app.get('/api/saludo', (req, res) => {
  res.send({ mensaje: '¡Hola Mundo Distribuido desde el Backend!' });
});

// --- 3. ESCUCHAR EN TODAS LAS INTERFACES ---
// Al pasar '0.0.0.0' como host, nos aseguramos de que el contenedor escuche
// las peticiones que vienen de la red interna de Docker Compose.
app.listen(port, '0.0.0.0', () => {
  console.log(`Backend escuchando en http://0.0.0.0:${port}`);
});