<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Lista de Reservas</h1>

    <div class="flex justify-between items-center mb-6">
      <button 
        @click="handleAgregarReserva"
        class="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-150"
      >
        ➕ Agregar Reserva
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
        Listado de reservas registradas (Total: {{ reservas.length }})
      </TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead class="w-[60px]">ID</TableHead>
          <TableHead>Pasajero ID</TableHead>
          <TableHead>Pasaje ID</TableHead>
          <TableHead>Fecha Compra</TableHead>
          <TableHead>Método Pago</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead class="text-center w-[150px]">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow 
          v-for="r in reservasPaginadas"
          :key="r.id"
        >
          <TableCell class="font-medium">{{ r.id }}</TableCell>
          <TableCell>{{ r.pasajero_id }}</TableCell>
          <TableCell>{{ r.pasaje_id }}</TableCell>
          <TableCell>{{ new Date(r.fecha_compra).toLocaleString() }}</TableCell>
          <TableCell>{{ r.metodo_pago }}</TableCell>
          <TableCell>{{ r.estado }}</TableCell>

          <TableCell class="flex justify-center space-x-2">
            <button 
              @click="handleEditar(r.id)"
              class="bg-yellow-500 text-white px-3 py-1 text-sm rounded hover:bg-yellow-600 transition"
            >
              ✏️ Editar
            </button>

            <button 
              @click="handleDelete(r.id)"
              class="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition"
            >
              🗑️ Eliminar
            </button>
          </TableCell>
        </TableRow>

        <TableRow v-if="!loading && reservas.length === 0">
          <TableCell colspan="7" class="text-center py-4 text-gray-500">
            No hay reservas registradas.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>

    <!-- PAGINACIÓN -->
    <div v-if="reservas.length > itemsPorPagina" class="mt-6 flex justify-center">
      <Pagination 
        v-slot="{ page }"
        :items-per-page="itemsPorPagina"
        :total="reservas.length"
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

interface Reserva {
  id: number
  pasajero_id: number
  pasaje_id: number
  fecha_compra: string
  metodo_pago: string
  estado: string
}

const reservas = ref<Reserva[]>([])
const paginaActual = ref(1)
const itemsPorPagina = 10
const loading = ref(true)

const reservasPaginadas = computed(() => {
  const inicio = (paginaActual.value - 1) * itemsPorPagina
  return reservas.value.slice(inicio, inicio + itemsPorPagina)
})

const fetchReservas = async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('reserva')
    .select('*')
    .order('id', { ascending: true })

  if (error) {
    console.error('Error al obtener reservas:', error.message)
    reservas.value = []
  } else {
    reservas.value = data ?? []
  }

  loading.value = false
}

const handleAgregarReserva = () => {
  alert('Funcionalidad Agregar Reserva pendiente de implementación.')
}

const handleEditar = (id: number) => {
  alert(`Funcionalidad Editar pendiente para la reserva ID ${id}.`)
}

const handleDelete = async (id: number) => {
  if (!confirm(`¿Eliminar la reserva con ID ${id}?`)) return

  const { error } = await supabase.from('reserva').delete().eq('id', id)

  if (error) {
    alert(`Error al eliminar: ${error.message}`)
  } else {
    alert('Reserva eliminada correctamente.')
    fetchReservas()
  }
}

onMounted(() => fetchReservas())
</script>

<style scoped></style>
