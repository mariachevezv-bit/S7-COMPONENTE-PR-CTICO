<script setup>
import { ref } from 'vue';
import axios from 'axios';
import './FormularioPersona.css'; // <-- importar estilos separados

const API_URL = 'http://localhost:3000/api/personas';

const initialFormData = {
  dni: '', nombres: '', apellidos: '', fechaNacimiento: '',
  genero: '', ciudad: ''
};

const formData = ref({ ...initialFormData });
const mensaje = ref('');
const errors = ref({});
const touched = ref({});
const formSubmitted = ref(false);

const validarCampo = (name, value) => {
  let err;
  switch (name) {
    case 'dni':
      if (!value) err = 'DNI es obligatorio.';
      else if (!/^\d+$/.test(value)) err = 'DNI solo debe contener números.';
      break;
    case 'nombres':
      if (!value) err = 'Nombres son obligatorios.';
      else if (value.length < 3) err = 'Mínimo 3 letras.';
      break;
    case 'apellidos':
      if (!value) err = 'Apellidos son obligatorios.';
      else if (value.length < 3) err = 'Mínimo 3 letras.';
      break;
    case 'fechaNacimiento':
      if (!value) err = 'Fecha de Nacimiento es obligatoria.';
      break;
    case 'genero':
      if (!value) err = 'Debe seleccionar un Género.';
      break;
    case 'ciudad':
      if (!value) err = 'Debe seleccionar una Ciudad.';
      break;
    default:
      break;
  }
  if (err) errors.value = { ...errors.value, [name]: err };
  else {
    const { [name]: removed, ...rest } = errors.value;
    errors.value = rest;
  }
};

const handleInput = (e) => {
  const name = e.target.name;
  let value = e.target.value;

  if (name === 'nombres' || name === 'apellidos') {
    value = value.replace(/\d/g, '');
    formData.value[name] = value;
  } else {
    formData.value[name] = value;
  }

  validarCampo(name, value);
};

const handleBlur = (e) => {
  const name = e.target.name;
  touched.value = { ...touched.value, [name]: true };
  validarCampo(name, formData.value[name]);
};

const validarCliente = () => {
  const fields = Object.keys(initialFormData);
  const newErrors = {};
  fields.forEach((f) => {
    const v = formData.value[f];
    switch (f) {
      case 'dni':
        if (!v) newErrors.dni = 'DNI es obligatorio.';
        else if (!/^\d+$/.test(v)) newErrors.dni = 'DNI solo debe contener números.';
        break;
      case 'nombres':
        if (!v) newErrors.nombres = 'Nombres son obligatorios.';
        else if (v.length < 3) newErrors.nombres = 'Mínimo 3 letras.';
        break;
      case 'apellidos':
        if (!v) newErrors.apellidos = 'Apellidos son obligatorios.';
        else if (v.length < 3) newErrors.apellidos = 'Mínimo 3 letras.';
        break;
      case 'fechaNacimiento':
        if (!v) newErrors.fechaNacimiento = 'Fecha de Nacimiento es obligatoria.';
        break;
      case 'genero':
        if (!v) newErrors.genero = 'Debe seleccionar un Género.';
        break;
      case 'ciudad':
        if (!v) newErrors.ciudad = 'Debe seleccionar una Ciudad.';
        break;
      default:
        break;
    }
  });
  errors.value = newErrors;
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async () => {
  formSubmitted.value = true;
  const allTouched = {};
  Object.keys(initialFormData).forEach(k => { allTouched[k] = true; });
  touched.value = allTouched;

  if (!validarCliente()) {
    mensaje.value = '❌ Completa los campos obligatorios.';
    setTimeout(() => { mensaje.value = ''; }, 3500);
    return;
  }

  try {
    await axios.post(API_URL, formData.value);
    mensaje.value = '✅ Registro creado con éxito.';
    formData.value = { ...initialFormData };
    errors.value = {};
    touched.value = {};
    formSubmitted.value = false;
  } catch (error) {
    console.error('Error en la API:', error);
    const msg = error.response?.data?.msg || 'Error desconocido al guardar.';
    mensaje.value = `❌ Error: ${msg}`;
  }
  setTimeout(() => { mensaje.value = ''; }, 3500);
};
</script>

<template>
  <div class="form-wrapper">
    <form @submit.prevent="handleSubmit" class="person-form" novalidate>
      <h2 class="form-title">Registro de Persona</h2>

      <div class="grid">
        <div class="field">
          <label for="dni">DNI</label>
          <input
            id="dni"
            name="dni"
            placeholder="Ej. 1234567890"
            v-model="formData.dni"
            @input="handleInput"
            @blur="handleBlur"
            type="text"
          />
          <p v-if="(touched.dni || formSubmitted) && errors.dni" class="error-msg">{{ errors.dni }}</p>
        </div>

        <div class="field">
          <label for="nombres">Nombres</label>
          <input
            id="nombres"
            name="nombres"
            placeholder="Tu(s) nombre(s)"
            v-model="formData.nombres"
            @input="handleInput"
            @blur="handleBlur"
            type="text"
          />
          <p v-if="(touched.nombres || formSubmitted) && errors.nombres" class="error-msg">{{ errors.nombres }}</p>
        </div>

        <div class="field">
          <label for="apellidos">Apellidos</label>
          <input
            id="apellidos"
            name="apellidos"
            placeholder="Tu(s) apellido(s)"
            v-model="formData.apellidos"
            @input="handleInput"
            @blur="handleBlur"
            type="text"
          />
          <p v-if="(touched.apellidos || formSubmitted) && errors.apellidos" class="error-msg">{{ errors.apellidos }}</p>
        </div>

        <div class="field">
          <label for="fechaNacimiento">Fecha de Nacimiento</label>
          <input
            id="fechaNacimiento"
            name="fechaNacimiento"
            placeholder="dd/mm/aaaa"
            v-model="formData.fechaNacimiento"
            @input="handleInput"
            @blur="handleBlur"
            type="date"
          />
          <p v-if="(touched.fechaNacimiento || formSubmitted) && errors.fechaNacimiento" class="error-msg">{{ errors.fechaNacimiento }}</p>
        </div>

        <div class="field">
          <label>Género</label>
          <div class="radio-row">
            <label class="radio-inline">
              <input type="radio" name="genero" value="Masculino" v-model="formData.genero" @change="handleInput" @blur="handleBlur" />
              Masculino
            </label>
            <label class="radio-inline">
              <input type="radio" name="genero" value="Femenino" v-model="formData.genero" @change="handleInput" @blur="handleBlur" />
              Femenino
            </label>
            <label class="radio-inline">
              <input type="radio" name="genero" value="Otro" v-model="formData.genero" @change="handleInput" @blur="handleBlur" />
              Otro
            </label>
          </div>
          <p v-if="(touched.genero || formSubmitted) && errors.genero" class="error-msg">{{ errors.genero }}</p>
        </div>

        <div class="field">
          <label for="ciudad">Ciudad</label>
          <select
            id="ciudad"
            name="ciudad"
            v-model="formData.ciudad"
            @change="handleInput"
            @blur="handleBlur"
          >
            <option value="" disabled>Selecciona una ciudad</option>
            <option value="Guayaquil">Guayaquil</option>
            <option value="Quito">Quito</option>
            <option value="Cuenca">Cuenca</option>
            <option value="Manta">Manta</option>
            <option value="Loja">Loja</option>
          </select>
          <p v-if="(touched.ciudad || formSubmitted) && errors.ciudad" class="error-msg">{{ errors.ciudad }}</p>
        </div>
      </div>

      <div class="actions">
        <button type="submit" class="btn-save">Guardar Registro</button>
        <p v-if="mensaje" :class="['status', mensaje.startsWith('✅') ? 'ok' : 'bad']">{{ mensaje }}</p>
      </div>
    </form>
  </div>
</template>
