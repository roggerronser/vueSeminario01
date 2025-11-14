<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Lista de Pasajes</h1>

    <div class="flex justify-between items-center mb-6">
      <button 
        @click="handleAgregarPasaje"
        class="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-150"
      >
        ➕ Agregar Pasaje
      </button>

      <RouterLink :to="{ name: '/' }" class="text-blue-600 hover:underline">
        Ir al dashboard
      </RouterLink>
    </div>

    <div v-if="loading" class="text-center py-8 text-gray-500">
      Cargando datos...
    </div>

    <Table v-else class="mt-6 w-full">
      <TableCaption>
        Listado de pasajes registrados (Total: {{ pasajes.length }})
      </TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead class="w-[60px]">ID</TableHead>
          <TableHead>Origen</TableHead>
          <TableHead>Destino</TableHead>
          <TableHead>Fecha Viaje</TableHead>
          <TableHead>Precio</TableHead>
          <TableHead>Empresa</TableHead>
          <TableHead>Acento</TableHead>
          <TableHead class="text-center w-[150px]">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow 
          v-for="p in pasajesPaginados"
          :key="p.id"
        >
          <TableCell class="font-medium">{{ p.id }}</TableCell>
          <TableCell>{{ p.origen }}</TableCell>
          <TableCell>{{ p.destino }}</TableCell>
          <TableCell>{{ p.fecha_viaje }}</TableCell>
          <TableCell>S/. {{ p.precio }}</TableCell>
          <TableCell>{{ p.empresa }}</TableCell>
          <TableCell>{{ p.aciento }}</TableCell>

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

        <TableRow v-if="!loading && pasajes.length === 0">
          <TableCell colspan="8" class="text-center py-4 text-gray-500">
            No hay pasajes registrados.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>

    <!-- PAGINACIÓN -->
    <div v-if="pasajes.length > itemsPorPagina" class="mt-6 flex justify-center">
      <Pagination 
        v-slot="{ page }"
        :items-per-page="itemsPorPagina"
        :total="pasajes.length"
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
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow
} from '@/components/ui/table'

import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem,
  PaginationNext, PaginationPrevious,
} from '@/components/ui/pagination'

interface Pasaje {
  id: number
  created_at: string
  origen: string
  destino: string
  fecha_viaje: string
  precio: number
  empresa: string
  aciento: string
}

const pasajes = ref<Pasaje[]>([])
const paginaActual = ref(1)
const itemsPorPagina = 10
const loading = ref(true)

const pasajesPaginados = computed(() => {
  const inicio = (paginaActual.value - 1) * itemsPorPagina
  return pasajes.value.slice(inicio, inicio + itemsPorPagina)
})

const fetchPasajes = async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('pasajes')
    .select('*')
    .order('id', { ascending: true })

  if (error) {
    console.error('Error al obtener pasajes:', error.message)
    pasajes.value = []
  } else {
    pasajes.value = data ?? []
  }

  loading.value = false
}

const handleAgregarPasaje = () => {
  alert('Funcionalidad Agregar Pasaje pendiente de implementación.')
}

const handleEditar = (id: number) => {
  alert(`Funcionalidad Editar pendiente para el pasaje ID ${id}.`)
}

const handleDelete = async (id: number) => {
  if (!confirm(`¿Eliminar el pasaje con ID ${id}?`)) return

  const { error } = await supabase.from('pasajes').delete().eq('id', id)

  if (error) {
    alert(`Error al eliminar: ${error.message}`)
  } else {
    alert('Pasaje eliminado correctamente.')
    fetchPasajes()
  }
}

onMounted(() => fetchPasajes())
</script>

<style scoped></style>
