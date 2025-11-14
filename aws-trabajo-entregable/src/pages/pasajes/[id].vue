<template>
  <div>
    <h1>Alumno numero {{ route.params.id }}</h1>
    <RouterLink :to="{name:'/'}">
      Ir al dashboard
    </RouterLink>
    <br>
    <RouterLink :to="{name:'/alumno/'}">
      Volver a alumnos
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute()
</script>

<style scoped>
</style>