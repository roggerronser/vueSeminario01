<template>
  <div>
    <h1>Pasajero número {{ route.params.id }}</h1>
    <RouterLink :to="{ name: '/' }">Ir al dashboard</RouterLink>
    <br />
    <RouterLink :to="{ name: '/pasajeros/' }">Volver a pasajeros</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

<style scoped></style>
