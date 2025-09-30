<script setup>
import FormularioPersona from './components/FormularioPersona.vue';
</script>

<template>
    <div id="app-minimal">
        <FormularioPersona />
    </div>
</template>

<style>
/* Estilos globales (NO scoped) para asegurar el fondo y centrado */
body {
    margin: 0;
    font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
    background-color: #f0f4f8; /* Fondo muy claro y suave */
    color: #333;
}

#app-minimal {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    width: 100%;
}
</style>