// backend/models/Persona.js
const mongoose = require('mongoose');

const PersonaSchema = mongoose.Schema({
    dni: {
        type: String,
        required: true,
        unique: true, // Importante: DNI debe ser único
        trim: true
    },
    nombres: {
        type: String,
        required: true,
        trim: true
    },
    apellidos: {
        type: String,
        required: true,
        trim: true
    },
    fechaNacimiento: {
        type: Date,
        required: true
    },
    genero: {
        type: String,
        required: true,
        enum: ['Masculino', 'Femenino', 'Otro']
    },
    ciudad: {
        type: String,
        required: true
    },
    fechaRegistro: {
        type: Date,
        default: Date.now()
    }
});

module.exports = mongoose.model('Persona', PersonaSchema);