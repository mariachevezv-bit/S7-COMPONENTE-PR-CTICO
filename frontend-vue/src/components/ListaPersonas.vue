<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

// Define las propiedades (props) que este componente recibirá del padre (App.vue)
const props = defineProps({
    // Función para notificar al padre cuando se selecciona un registro para edición
    onEdit: {
        type: Function,
        required: true
    }
});

const API_URL = 'http://localhost:3000/api/personas';
const personas = ref([]);
const loading = ref(true);
const error = ref(null);
const successMessage = ref(null);

// --- Funciones CRUD ---

// R (Read): Obtiene todos los registros
const fetchPersonas = async () => {
    loading.value = true;
    error.value = null;
    try {
        const response = await axios.get(API_URL);
        personas.value = response.data;
    } catch (err) {
        console.error('Error al obtener las personas:', err);
        error.value = 'Error al cargar los datos. Asegúrate de que el backend esté activo (puerto 3000).';
    } finally {
        loading.value = false;
    }
};

// D (Delete): Elimina un registro por ID
const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de que quieres eliminar este registro? Esta acción es irreversible.')) {
        try {
            await axios.delete(`${API_URL}/${id}`);
            successMessage.value = '✅ Registro eliminado con éxito.';
            
            // Recarga la lista después de la eliminación
            fetchPersonas();

            // Limpia el mensaje después de 3 segundos
            setTimeout(() => successMessage.value = null, 3000);
        } catch (err) {
            console.error('Error al eliminar la persona:', err);
            error.value = '❌ Error al intentar eliminar el registro.';
        }
    }
};

// Se ejecuta automáticamente cuando el componente es montado (listo para mostrarse)
onMounted(fetchPersonas);

// Función de utilidad para formatear la fecha
const formatFecha = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
};
</script>

<template>
    <div class="list-container">
        <h2>Listado de Personas Registradas</h2>
        <button @click="fetchPersonas" class="refresh-button">
            Actualizar Lista
        </button>

        <p v-if="successMessage" class="status-message success">{{ successMessage }}</p>
        <p v-if="error" class="status-message error">{{ error }}</p>
        <p v-if="loading">Cargando registros...</p>
        <p v-else-if="personas.length === 0" class="no-data">No hay personas registradas. ¡Empieza en el formulario!</p>
        
        <div v-else class="table-wrapper">
            <table>
                <thead>
                    <tr>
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
                    <tr v-for="persona in personas" :key="persona._id">
                        <td>{{ persona.dni }}</td>
                        <td>{{ persona.nombres }}</td>
                        <td>{{ persona.apellidos }}</td>
                        <td>{{ formatFecha(persona.fechaNacimiento) }}</td>
                        <td>{{ persona.genero }}</td>
                        <td>{{ persona.ciudad }}</td>
                        <td>
                            <button @click="props.onEdit(persona)" class="action-btn edit-btn">
                                Editar
                            </button>
                            <button @click="handleDelete(persona._id)" class="action-btn delete-btn">
                                Eliminar
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
/* Estilos para ListaPersonas.vue */
.list-container {
    max-width: 900px;
    margin: 40px auto;
    padding: 20px;
    background-color: #2c3e50; /* Azul oscuro */
    color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

h2 {
    color: #e53935; /* Rojo coral */
    text-align: center;
    margin-bottom: 25px;
    font-size: 1.8em;
}

.refresh-button {
    background-color: #5d6d7e;
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s;
    margin-bottom: 20px;
}
.refresh-button:hover {
    background-color: #4a596a;
}

.status-message {
    padding: 10px;
    border-radius: 4px;
    margin-bottom: 15px;
    font-weight: bold;
    text-align: center;
}
.status-message.success {
    background-color: #28a745;
}
.status-message.error {
    background-color: #dc3545;
}

.no-data {
    text-align: center;
    font-style: italic;
    opacity: 0.8;
}

/* Estilos de la tabla */
.table-wrapper {
    overflow-x: auto; /* Permite scroll horizontal en móvil */
}

table {
    width: 100%;
    border-collapse: separate; /* Cambiado de collapse a separate */
    border-spacing: 0;
    font-size: 0.9em;
}

th, td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

th {
    background-color: #e53935; /* Rojo coral para encabezados */
    color: white;
    font-weight: bold;
    text-transform: uppercase;
}

tbody tr:hover {
    background-color: rgba(255, 255, 255, 0.1); /* Resaltado al pasar el ratón */
}

/* Estilos de los botones de acción */
.action-btn {
    padding: 6px 10px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85em;
    margin-right: 5px;
    transition: background-color 0.3s;
}

.edit-btn {
    background-color: #61dafb; /* Azul claro */
    color: #333;
}
.edit-btn:hover {
    background-color: #4ac7e9;
}

.delete-btn {
    background-color: #dc3545; /* Rojo de eliminación */
    color: white;
}
.delete-btn:hover {
    background-color: #c82333;
}

/* Responsividad */
@media (max-width: 600px) {
    .list-container {
        margin: 20px 10px;
        padding: 15px;
    }
    th, td {
        padding: 8px 10px;
    }
}
</style>