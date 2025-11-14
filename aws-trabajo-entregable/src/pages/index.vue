<template>
  <div class="min-h-screen text-gray-900 dark:text-gray-100 p-8 transition">

    <h1 class="text-3xl font-bold mb-6 text-center">Dashboard</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">

      <RouterLink 
        :to="{name:'/pasajeros/'}"
        class="block p-6 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        <h2 class="text-xl font-semibold mb-2">Pasajeros</h2>
        <p class="text-gray-500 dark:text-gray-300 text-sm">Ver lista de pasajeros</p>
      </RouterLink>

      <RouterLink 
        :to="{name:'/pasajes/'}"
        class="block p-6 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        <h2 class="text-xl font-semibold mb-2">Pasajes</h2>
        <p class="text-gray-500 dark:text-gray-300 text-sm">Ver lista de pasajes</p>
      </RouterLink>

  
      <RouterLink 
        :to="{name:'/reservas/'}"
        class="block p-6 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        <h2 class="text-xl font-semibold mb-2">Reservas</h2>
        <p class="text-gray-500 dark:text-gray-300 text-sm">Ver lista de reservas</p>
      </RouterLink>


      <RouterLink
        :to="{ name:'/formulario/' }"
        class="block p-6 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        <h2 class="text-xl font-semibold mb-2">Nuevo Pasaje Ayacucho → VRAEM</h2>
        <p class="text-sm">Registrar pasajero + pasaje + reserva desde un solo lugar</p>
      </RouterLink>

    </div>

  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
