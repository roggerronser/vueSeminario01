<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Lista de Pasajeros</h1>

    <div class="flex justify-between items-center mb-6">
      <button 
        @click="handleAgregarPasajero"
        class="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-150"
      >
        ➕ Agregar Pasajero
      </button>

      <RouterLink :to="{ name: '/' }" class="text-blue-600 hover:underline">
        Ir al dashboard
      </RouterLink>
    </div>

    <div v-if="loading" class="text-center py-8 text-gray-500">
        Cargando datos...
    </div>

    <Table v-else class="mt-6 w-full">
      <TableCaption>Listado de pasajeros registrados (Total: {{ pasajeros.length }})</TableCaption>

      <TableHeader>
        <TableRow> <TableHead class="w-[60px]">ID</TableHead>
          <TableHead>Nombre</TableHead>
          <TableHead>Apellidos</TableHead>
          <TableHead>DNI</TableHead>
          <TableHead>Teléfono</TableHead>
          <TableHead>Correo</TableHead>
          <TableHead class="text-center w-[150px]">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow v-for="p in pasajerosPaginados" :key="p.id"> <TableCell class="font-medium">{{ p.id }}</TableCell>
          <TableCell>{{ p.nombre }}</TableCell>
          <TableCell>{{ p.apellidos }}</TableCell>
          <TableCell>{{ p.dni }}</TableCell>
          <TableCell>{{ p.telefono || '-' }}</TableCell>
          <TableCell>{{ p.correo || '-' }}</TableCell>
          
          <TableCell class="flex justify-center space-x-2">
            <button 
              @click="handleEditar(p.id)"
              class="bg-yellow-500 text-white px-3 py-1 text-sm rounded hover:bg-yellow-600 transition"
            >
              ✏️ Editar
            </button>
            <button 
              @click="handleDelete(p.id)"
              class="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition"
            >
              🗑️ Eliminar
            </button>
          </TableCell>
          
        </TableRow>

        <TableRow v-if="!loading && pasajeros.length === 0">
          <TableCell colspan="7" class="text-center py-4 text-gray-500"> No hay pasajeros registrados.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>

    <div v-if="pasajeros.length > itemsPorPagina" class="mt-6 flex justify-center">
      <Pagination 
        v-slot="{ page }"
        :items-per-page="itemsPorPagina"
        :total="pasajeros.length"
        :default-page="paginaActual"
        @update:page="(p) => paginaActual = p"
      >
        <PaginationContent v-slot="{ items }">
          <PaginationPrevious />

          <template v-for="(item, index) in items" :key="index">
            <PaginationItem
              v-if="item.type === 'page'"
              :value="item.value"
              :is-active="item.value === page"
              @click="paginaActual = item.value"
            >
              {{ item.value }}
            </PaginationItem>
            <PaginationEllipsis v-if="item.type === 'ellipsis'" />
          </template>
          
          <PaginationNext />
        </PaginationContent>
      </Pagination>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'

import {
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious,
} from '@/components/ui/pagination'

interface Pasajero {
  id: number
  created_at: string
  nombre: string
  apellidos: string
  dni: string
  telefono?: string | null
  correo?: string | null
}

const pasajeros = ref<Pasajero[]>([])
const paginaActual = ref(1)
const itemsPorPagina = 10
const loading = ref(true) 

const pasajerosPaginados = computed(() => {
  const inicio = (paginaActual.value - 1) * itemsPorPagina
  const fin = inicio + itemsPorPagina
  return pasajeros.value.slice(inicio, fin)
})

const fetchPasajeros = async () => {
  loading.value = true
  const { data, error } = await supabase.from('pasajeros').select('*').order('id', { ascending: true })
  if (error) {
    console.error('Error al obtener pasajeros:', error.message)
    pasajeros.value = [] 
  } else {
    pasajeros.value = data ?? []
  }
  loading.value = false
}


const handleAgregarPasajero = () => {
  console.log('Acción: Navegar a la página/modal para agregar un nuevo pasajero.')
  alert('Funcionalidad Agregar Pasajero: Pendiente de implementación.')
}

const handleEditar = (id: number) => {
  console.log(`Acción: Navegar a la página/modal para editar el Pasajero con ID: ${id}`)
  alert(`Funcionalidad Editar: Pendiente de implementación para ID ${id}.`)
}

const handleDelete = async (id: number) => {
  if (!confirm(`¿Estás seguro de que quieres eliminar al Pasajero con ID ${id}?`)) {
    return
  }
  
  const { error } = await supabase
    .from('pasajeros')
    .delete()
    .eq('id', id) 
    
  if (error) {
    console.error('Error al eliminar el pasajero:', error.message)
    alert(`Error al eliminar: ${error.message}`)
  } else {
    console.log(`Pasajero con ID ${id} eliminado correctamente.`)
    alert('Pasajero eliminado correctamente.')
    
    await fetchPasajeros()
  }
}

onMounted(() => {
  fetchPasajeros()
})
</script>

<style scoped>

</style>