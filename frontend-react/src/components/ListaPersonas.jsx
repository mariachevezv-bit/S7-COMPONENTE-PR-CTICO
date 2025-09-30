// src/components/ListaPersonas.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// URL base de tu backend. Asegúrate de que coincida con tu server.js (http://localhost:3000)
const API_URL = 'http://localhost:3000/api/personas';

// Este componente solo se usa para listar. Recibe una función para notificar a App.jsx 
// cuando se necesita recargar la lista o editar un registro.
const ListaPersonas = ({ onEdit, onDataChange }) => {
    const [personas, setPersonas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Función principal para cargar todos los registros
    const fetchPersonas = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(API_URL);
            // La API debería devolver un array de personas
            setPersonas(response.data);
            onDataChange(); // Notifica al componente padre (App.jsx) que la lista ha cambiado
        } catch (err) {
            console.error('Error al obtener las personas:', err);
            setError('Error al cargar los datos. Asegúrate de que el backend esté activo (puerto 3000).');
        } finally {
            setLoading(false);
        }
    };

    // useEffect se ejecuta una sola vez al montar el componente (gracias al array vacío [])
    useEffect(() => {
        fetchPersonas();
    }, []);

    // Función para eliminar un registro
    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este registro?')) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                // Si la eliminación fue exitosa, recarga la lista
                fetchPersonas();
            } catch (err) {
                console.error('Error al eliminar la persona:', err);
                setError('Error al intentar eliminar el registro.');
            }
        }
    };

    if (loading) return <p>Cargando registros...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (personas.length === 0) return <p>No hay personas registradas. ¡Usa el formulario para empezar!</p>;

    return (
        <div style={{ marginTop: '20px' }}>
            <h2>Listado de Personas Registradas</h2>
            <button onClick={fetchPersonas} style={{ marginBottom: '15px' }}>
                Actualizar Lista
            </button>
            
            {/* Tabla para mostrar los datos */}
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th>DNI</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>F. Nacimiento</th>
                        <th>Género</th>
                        <th>Ciudad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {personas.map((persona) => (
                        <tr key={persona._id}>
                            <td>{persona.dni}</td>
                            <td>{persona.nombres}</td>
                            <td>{persona.apellidos}</td>
                            {/* Formatea la fecha para mejor visualización */}
                            <td>{new Date(persona.fechaNacimiento).toLocaleDateString('es-ES')}</td> 
                            <td>{persona.genero}</td>
                            <td>{persona.ciudad}</td>
                            <td>
                                {/* Llama a la función onEdit pasada por App.jsx para cargar el formulario 
                                con los datos de esta persona.
                                */}
                                <button onClick={() => onEdit(persona)} style={{ marginRight: '10px' }}>
                                    Editar
                                </button>
                                {/* Botón para eliminar */}
                                <button onClick={() => handleDelete(persona._id)}>
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListaPersonas;