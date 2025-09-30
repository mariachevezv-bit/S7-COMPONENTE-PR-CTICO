// src/components/FormularioPersona.jsx
import React, { useState } from 'react';
import './FormularioPersona.css'; // Asegúrate de que este archivo exista

// URL base de tu backend 
const API_URL = 'http://localhost:3000/api/personas';

const FormularioPersona = () => {
    const [formData, setFormData] = useState({
        dni: '', nombres: '', apellidos: '', fechaNacimiento: '', 
        genero: '', ciudad: '' // Ciudad se inicializa vacía para forzar selección
    });
    const [mensaje, setMensaje] = useState('');
    const [errors, setErrors] = useState({}); // Objeto para manejar errores

    // 1. Función de validación del lado del cliente
    const validarCliente = (data) => {
        const newErrors = {};
        
        // Validación DNI: 10 dígitos, solo números
        if (!data.dni) newErrors.dni = 'DNI es obligatorio.';
        else if (!/^\d{10}$/.test(data.dni)) newErrors.dni = 'DNI debe tener 10 números.';
        
        if (!data.nombres) newErrors.nombres = 'Nombres son obligatorios.';
        if (!data.apellidos) newErrors.apellidos = 'Apellidos son obligatorios.';
        if (!data.fechaNacimiento) newErrors.fechaNacimiento = 'Fecha de Nacimiento es obligatoria.';
        if (!data.genero) newErrors.genero = 'Debe seleccionar un Género.';
        if (!data.ciudad || data.ciudad === '') newErrors.ciudad = 'Debe seleccionar una Ciudad.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // Retorna true si no hay errores
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // 2. Limpiar errores para el campo actual al cambiar su valor
        if (errors[name]) {
             setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validarCliente(formData)) {
            setMensaje('❌ Por favor, corrige los errores marcados en rojo.');
            return;
        }

        try {
            const res = await fetch(API_URL, { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            
            if (res.ok) {
                setMensaje('✅ Persona registrada con éxito!');
                setFormData({ dni: '', nombres: '', apellidos: '', fechaNacimiento: '', genero: '', ciudad: '' });
                setErrors({}); 
            } else {
                // Maneja el error de DNI duplicado o validación del servidor
                setMensaje(`❌ Error al registrar: ${data.msg || 'Error desconocido'}`); 
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            setMensaje('❌ Error de conexión con el servidor. Asegúrate de que el backend esté activo (http://localhost:3000).');
        }
        // Limpiar mensaje después de 4 segundos
        setTimeout(() => setMensaje(''), 4000);
    };

    return (
        <div className="form-container">
            <div className="form-content">
                <h1 className="form-title">Crear Nuevo Registro</h1>
                
                {mensaje && (
                    <p className={`status-message ${mensaje.startsWith('✅') ? 'success' : 'error'}`}>
                        {mensaje}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="register-form">
                    {/* Campo DNI */}
                    <div className="input-group">
                        <label htmlFor="dni">DNI</label>
                        <input 
                            type="text" 
                            id="dni" 
                            name="dni" 
                            value={formData.dni} 
                            onChange={handleChange} 
                            placeholder="Ej. 1234567890" 
                        />
                        {/* 3. Muestra el error en rojo si existe */}
                        {errors.dni && <span className="error-text">{errors.dni}</span>}
                    </div>

                    {/* Campo Nombres */}
                    <div className="input-group">
                        <label htmlFor="nombres">Nombres</label>
                        <input 
                            type="text" 
                            id="nombres" 
                            name="nombres" 
                            value={formData.nombres} 
                            onChange={handleChange} 
                            placeholder="Tu(s) nombre(s)" 
                        />
                         {errors.nombres && <span className="error-text">{errors.nombres}</span>}
                    </div>
                    
                    {/* Campo Apellidos */}
                    <div className="input-group">
                        <label htmlFor="apellidos">Apellidos</label>
                        <input 
                            type="text" 
                            id="apellidos" 
                            name="apellidos" 
                            value={formData.apellidos} 
                            onChange={handleChange} 
                            placeholder="Tu(s) apellido(s)" 
                        />
                        {errors.apellidos && <span className="error-text">{errors.apellidos}</span>}
                    </div>

                    {/* Campo Fecha de Nacimiento */}
                    <div className="input-group">
                        <label htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
                        <input 
                            type="date" 
                            id="fechaNacimiento" 
                            name="fechaNacimiento" 
                            value={formData.fechaNacimiento} 
                            onChange={handleChange} 
                        />
                        {errors.fechaNacimiento && <span className="error-text">{errors.fechaNacimiento}</span>}
                    </div>

                    {/* Radiobuttons Género */}
                    <div className="input-group radio-full-width">
                        <label>Género</label>
                        <div className="radio-group">
                            <input type="radio" id="generoMasculino" name="genero" value="Masculino" checked={formData.genero === 'Masculino'} onChange={handleChange} />
                            <label htmlFor="generoMasculino">Masculino</label>
                            
                            <input type="radio" id="generoFemenino" name="genero" value="Femenino" checked={formData.genero === 'Femenino'} onChange={handleChange} />
                            <label htmlFor="generoFemenino">Femenino</label>
                            
                            <input type="radio" id="generoOtro" name="genero" value="Otro" checked={formData.genero === 'Otro'} onChange={handleChange} />
                            <label htmlFor="generoOtro">Otro</label>
                        </div>
                        {errors.genero && <span className="error-text">{errors.genero}</span>}
                    </div>

                    {/* Select Ciudad */}
                    <div className="input-group radio-full-width">
                        <label htmlFor="ciudad">Ciudad</label>
                        <select 
                            id="ciudad" 
                            name="ciudad" 
                            value={formData.ciudad} 
                            onChange={handleChange} 
                        >
                            <option value="">Selecciona una ciudad</option>
                            <option value="Guayaquil">Guayaquil</option>
                            <option value="Quito">Quito</option>
                            <option value="Cuenca">Cuenca</option>
                            <option value="Manta">Manta</option>
                            <option value="Loja">Loja</option>
                        </select>
                        {errors.ciudad && <span className="error-text">{errors.ciudad}</span>}
                    </div>
                    
                    

                    <button type="submit" className="submit-button">Crear Registro</button>
                </form>
            </div>
        </div>
    );
};

export default FormularioPersona;