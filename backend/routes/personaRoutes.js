// backend/routes/personaRoutes.js
const express = require('express');
const router = express.Router();
// Asume que tienes un controlador o módulo de lógica de negocio (CRUD)
const personaController = require('../controllers/personaController'); 

// Ruta C (Create): POST /api/personas
router.post('/', personaController.crearPersona); 

// Ruta R (Read): GET /api/personas
router.get('/', personaController.obtenerPersonas); 

// Ruta U (Update): PUT /api/personas/:id
router.put('/:id', personaController.actualizarPersona); 

// Ruta D (Delete): DELETE /api/personas/:id
router.delete('/:id', personaController.eliminarPersona); 

module.exports = router;