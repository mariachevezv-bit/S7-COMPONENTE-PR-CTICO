// backend/controllers/personaController.js
const Persona = require('../models/Persona'); 
const Joi = require('joi'); 

// Esquema de validación con Joi (Igual al anterior, solo para referencia)
const schema = Joi.object({
    dni: Joi.string().required().min(10).max(10).messages({'string.max': 'El DNI debe tener 10 dígitos.'}),
    nombres: Joi.string().required(),
    apellidos: Joi.string().required(),
    fechaNacimiento: Joi.date().required(),
    genero: Joi.string().valid('Masculino', 'Femenino', 'Otro').required(),
    ciudad: Joi.string().required(),
    // Excluir _id al validar las entradas
    _id: Joi.forbidden(), 
    __v: Joi.forbidden(),
    fechaRegistro: Joi.forbidden()
});

// C (Create)
exports.crearPersona = async (req, res) => {
    // ... (El código de crearPersona es correcto y no necesita cambios) ...
    try {
        const { error } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({ msg: error.details[0].message });
        }
        
        let persona = await Persona.findOne({ dni: req.body.dni });
        if (persona) {
            return res.status(409).json({ msg: 'El DNI ya está registrado en la base de datos.' });
        }
        
        persona = new Persona(req.body);
        await persona.save();
        res.json({ msg: 'Persona creada exitosamente', persona });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error del servidor al crear persona');
    }
};

// R (Read All)
exports.obtenerPersonas = async (req, res) => {
    try {
        const personas = await Persona.find();
        res.json(personas);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error del servidor al obtener personas');
    }
};

// U (Update) - Actualizar Persona
exports.actualizarPersona = async (req, res) => {
    try {
        const { id } = req.params;
        
        // 1. Validar solo las propiedades que se pueden editar
        const { error } = schema.validate(req.body);
        if (error) {
             // Si hay un error, lo envía de vuelta al cliente
            return res.status(400).json({ msg: error.details[0].message });
        }
        
        // El DNI no debería ser editable si lo usamos como clave única, 
        // pero validamos el resto del cuerpo
        let persona = await Persona.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

        if (!persona) {
            return res.status(404).json({ msg: 'Persona no encontrada.' });
        }

        res.json({ msg: 'Persona actualizada con éxito', persona });

    } catch (error) {
        console.error(error);
        // Si el error es de Mongoose (ej. ID inválido), se maneja aquí
        res.status(500).send('Error del servidor al actualizar persona');
    }
};

// D (Delete) - Eliminar Persona
exports.eliminarPersona = async (req, res) => {
    try {
        const { id } = req.params;

        const persona = await Persona.findByIdAndDelete(id);

        if (!persona) {
            return res.status(404).json({ msg: 'Persona no encontrada.' });
        }

        res.json({ msg: 'Persona eliminada con éxito' });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error del servidor al eliminar persona');
    }
};