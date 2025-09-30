// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // <-- NECESARIO: Importar CORS
require('dotenv').config(); 


// --- Configuración de Variables ---
// La variable de entorno se llama MONGODB_URI en el archivo .env
const DB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/formulariodb';
const PORT = process.env.PORT || 3000; 

// --- Inicialización de Express ---
const app = express();

// --- Conexión a MongoDB ---
mongoose.connect(DB_URI)
    .then(() => console.log('✅ Conexión exitosa a MongoDB'))
    .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// --- Middlewares ---
// CORS: Permite que el frontend (ej. localhost:5173) se conecte al backend (localhost:3000)
app.use(cors()); 
// Permite que Express lea los cuerpos de las peticiones en formato JSON (lo que envía tu formulario React)
app.use(express.json()); 

// --- Rutas ---
// 🚨 Importa y usa el archivo de rutas que maneja el CRUD
const personaRoutes = require('./routes/personaRoutes');
app.use('/api/personas', personaRoutes); // Todas las peticiones a /api/personas irán a personaRoutes

// --- Iniciar Servidor ---
// Ahora sí, se inicia el servidor y escucha el puerto
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});