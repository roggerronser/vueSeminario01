<template>
  <div class="max-w-3xl mx-auto p-6 text-white">
    <RouterLink :to="{ name: '/' }" class="text-blue-600 hover:underline">
        Ir al dashboard
    </RouterLink>
    <h1 class="text-3xl font-bold mb-6 text-center">Sistema de Pasajes</h1>

    <div class="flex justify-center gap-4 mb-6">
      <button @click="modo = 'reserva'"
              :class="modo==='reserva' ? 'bg-blue-600' : 'bg-gray-700'"
              class="px-4 py-2 rounded hover:bg-blue-500">
        Reservar Pasaje
      </button>
      <button @click="modo = 'reporte'"
              :class="modo==='reporte' ? 'bg-blue-600' : 'bg-gray-700'"
              class="px-4 py-2 rounded hover:bg-blue-500">
        Ver Reportes
      </button>
    </div>

    <div v-if="modo==='reserva'">
      
      <div class="p-5 border rounded-lg bg-gray-800 mb-6">
        <h2 class="text-lg font-semibold mb-3">Seleccionar Empresa y Fecha</h2>

        <select v-model="empresa" @change="cargarFechasDisponibles"
                class="border rounded-lg p-2 w-full bg-gray-900 text-white mb-4">
          <option disabled value="">Selecciona una empresa</option>
          <option v-for="e in empresas" :key="e.nombre" :value="e.nombre">{{ e.nombre }}</option>
        </select>

        <select v-model="fechaViaje"
                class="border rounded-lg p-2 w-full bg-gray-900 text-white mb-4">
          <option disabled value="">Fecha disponible</option>
          <option v-for="f in fechasDisponibles" :key="f.fecha" :value="f.fecha">
            {{ f.fecha }} - {{ f.origen }} → {{ f.destino }}
          </option>
        </select>
      </div>

      <!-- PASO 2: Selección de asientos -->
      <div v-if="empresa && fechaViaje" class="p-5 border rounded-lg bg-gray-800 mb-6">
        <h2 class="text-lg font-semibold mb-3">Seleccionar Asientos</h2>

        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="n in 24"
            :key="n+1"
            :disabled="asientosOcupados.includes(n+1)"
            @click="toggleAsiento(n+1)"
            :class="[ 
              'p-2 rounded text-white font-bold', 
              asientosSeleccionados.includes(n+1) ? 'bg-green-600' : 'bg-gray-700', 
              asientosOcupados.includes(n+1) ? 'bg-red-600 cursor-not-allowed' : 'hover:bg-blue-600' 
            ]">
            {{ n+1 }}
          </button>
        </div>

        <p v-if="asientosOcupados.length >= 24" class="mt-2 text-yellow-400">
          Todos los asientos ocupados para esta fecha y empresa.
        </p>
      </div>

      <div v-if="asientosSeleccionados.length > 0" class="p-5 border rounded-lg bg-gray-800 mb-6">
        <h2 class="text-lg font-semibold mb-3">Datos del Pasajero</h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input v-model="nombre" placeholder="Nombre"
                 class="border rounded-lg p-2 w-full bg-gray-900 text-white" />
          <input v-model="apellidos" placeholder="Apellidos"
                 class="border rounded-lg p-2 w-full bg-gray-900 text-white" />
          <input v-model="dni" placeholder="DNI"
                 class="border rounded-lg p-2 w-full bg-gray-900 text-white" />
          <input v-model="telefono" placeholder="Teléfono (opcional)"
                 class="border rounded-lg p-2 w-full bg-gray-900 text-white" />
          <input v-model="correo" placeholder="Correo (opcional)"
                 class="border rounded-lg p-2 w-full bg-gray-900 text-white" />
        </div>

        <select v-model="metodoPago"
                class="border rounded-lg p-2 w-full bg-gray-900 text-white mt-4">
          <option disabled value="">Método de Pago</option>
          <option value="efectivo">Efectivo</option>
          <option value="tarjeta">Tarjeta</option>
          <option value="transferencia">Transferencia</option>
        </select>

        <button @click="registrarTodo"
                class="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold">
          Registrar Pasajes y Generar Boleta
        </button>
      </div>

      <div v-if="boleta" class="p-5 mt-6 border rounded-lg bg-gray-700">
        <h2 class="text-xl font-bold mb-4">🎟️ Boleta de Reserva</h2>

        <p><strong>Pasajero:</strong> {{ boleta.pasajero.nombre }} {{ boleta.pasajero.apellidos }}</p>
        <p><strong>DNI:</strong> {{ boleta.pasajero.dni }}</p>

        <hr class="my-2 border-gray-500">

        <p><strong>Origen:</strong> {{ boleta.pasaje.origen }}</p>
        <p><strong>Destino:</strong> {{ boleta.pasaje.destino }}</p>
        <p><strong>Fecha del Viaje:</strong> {{ boleta.pasaje.fecha_viaje }}</p>
        <p><strong>Asiento(s):</strong> {{ boleta.asientos.join(', ') }}</p>
        <p><strong>Empresa:</strong> {{ boleta.pasaje.empresa }}</p>

        <hr class="my-2 border-gray-500">

        <p><strong>Método Pago:</strong> {{ boleta.reserva.metodo_pago }}</p>
        <p><strong>Estado:</strong> {{ boleta.reserva.estado }}</p>

        <hr class="my-2 border-gray-500">

        <p class="font-bold text-lg">ID Reserva: {{ boleta.reserva.id }}</p>
      </div>
    </div>

    <div v-if="modo==='reporte'">
      <div v-for="empresaRep in empresas" :key="empresaRep.nombre" class="p-5 border rounded-lg bg-gray-800 mt-6">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold">📊 Reporte - {{ empresaRep.nombre }}</h2>
          <button @click="generarPDF(empresaRep.nombre)" 
                  class="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-white text-sm">
            Descargar PDF
          </button>
        </div>

        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-gray-600">
              <th class="p-2">Fecha</th>
              <th class="p-2">Asientos Ocupados</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in reportePorEmpresa[empresaRep.nombre]" :key="r.fecha" class="border-b border-gray-700 cursor-pointer hover:bg-gray-700"
                @click="mostrarDetalleAsientos(empresaRep.nombre, r.fecha)">
              <td class="p-2">{{ r.fecha }}</td>
              <td class="p-2">{{ r.ocupados }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="border-t border-gray-600 font-bold">
              <td class="p-2">Total {{ empresaRep.nombre }}</td>
              <td class="p-2">{{ totalPorEmpresa[empresaRep.nombre] }}</td>
            </tr>
          </tfoot>
        </table>

        <div v-if="detalleFecha.empresa === empresaRep.nombre" class="mt-3 p-3 bg-gray-700 rounded">
          <p><strong>Fecha:</strong> {{ detalleFecha.fecha }}</p>
          <p><strong>Asientos Ocupados:</strong> {{ detalleFecha.asientos.join(', ') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import jsPDF from 'jspdf';


const modo = ref<'reserva'|'reporte'>('reserva')

const empresas = [
  { nombre: 'Empresa A', rutas: [
      { origen: 'Ayacucho', destino: 'VRAEM', dias: [0,2,4,6,8] },
      { origen: 'VRAEM', destino: 'Ayacucho', dias: [1,3,5,7,9] }
    ]},
  { nombre: 'Empresa B', rutas: [
      { origen: 'VRAEM', destino: 'Ayacucho', dias: [0,2,4,6,8] },
      { origen: 'Ayacucho', destino: 'VRAEM', dias: [1,3,5,7,9] }
    ]}
]

const empresa = ref('')
const fechaViaje = ref('')
const fechasDisponibles = ref<{fecha:string, origen:string, destino:string}[]>([])

const nombre = ref('')
const apellidos = ref('')
const dni = ref('')
const telefono = ref('')
const correo = ref('')
const metodoPago = ref<'efectivo'|'tarjeta'|'transferencia'|''>('')

const asientosOcupados = ref<number[]>([])
const asientosSeleccionados = ref<number[]>([])
const boleta = ref<any>(null)

const detalleFecha = ref<{empresa:string, fecha:string, asientos:number[]}>({empresa:'', fecha:'', asientos:[]})

const cargarFechasDisponibles = () => {
  fechasDisponibles.value = []
  if(!empresa.value) return

  const seleccion = empresas.find(e => e.nombre === empresa.value)
  if(!seleccion) return

  const hoy = new Date()

  for(const ruta of seleccion.rutas){
    for(const dia of ruta.dias){
      const f = new Date()
      f.setDate(hoy.getDate() + dia)
      fechasDisponibles.value.push({
        fecha: f.toISOString().split('T')[0],
        origen: ruta.origen,
        destino: ruta.destino
      })
    }
  }

  fechasDisponibles.value.sort((a,b) => a.fecha.localeCompare(b.fecha))
  fechaViaje.value = ''
}

watch([fechaViaje, empresa], async () => {
  if(!fechaViaje.value || !empresa.value) return
  const { data } = await supabase.from('pasajes')
    .select('aciento')
    .eq('fecha_viaje', fechaViaje.value)
    .eq('empresa', empresa.value)
  asientosOcupados.value = data?.map(p=>Number(p.aciento)) || []
})

const toggleAsiento = (n:number) => {
  if(asientosSeleccionados.value.includes(n)) {
    asientosSeleccionados.value = asientosSeleccionados.value.filter(a=>a!==n)
  } else {
    asientosSeleccionados.value.push(n)
  }
}

const registrarTodo = async () => {
  if(asientosSeleccionados.value.length===0) return alert('Selecciona al menos un asiento')
  if(!metodoPago.value) return alert('Selecciona un método de pago')

  const seleccionFecha = fechasDisponibles.value.find(f => f.fecha === fechaViaje.value)
  if(!seleccionFecha) return alert('Fecha inválida')

  const { data: pasajero, error: e1 } = await supabase.from('pasajeros')
    .insert([{ 
      nombre: nombre.value, apellidos: apellidos.value, dni: dni.value, 
      telefono: telefono.value||null, correo: correo.value||null 
    }])
    .select().single()
  if(e1) return alert(e1.message)

  let ultimaReserva:any = null

  for(const asiento of asientosSeleccionados.value){
    const { data: pasaje, error: e2 } = await supabase.from('pasajes')
      .insert([{ 
        origen: seleccionFecha.origen, 
        destino: seleccionFecha.destino, 
        fecha_viaje: fechaViaje.value, 
        precio: 50, 
        empresa: empresa.value, 
        aciento: asiento.toString() 
      }])
      .select().single()
    if(e2) return alert(e2.message)

    const { data: reserva, error: e3 } = await supabase.from('reserva')
      .insert([{ pasajero_id: pasajero.id, pasaje_id: pasaje.id, metodo_pago: metodoPago.value }])
      .select().single()
    if(e3) return alert(e3.message)

    ultimaReserva = reserva
  }

  boleta.value = {
    pasajero,
    pasaje: { origen: seleccionFecha.origen, destino: seleccionFecha.destino, empresa: empresa.value, fecha_viaje: fechaViaje.value },
    reserva: ultimaReserva,
    asientos: [...asientosSeleccionados.value]
  }

  alert('✅ Pasajes registrados y boleta generada')

  nombre.value=''; apellidos.value=''; dni.value=''; telefono.value=''; correo.value=''; metodoPago.value=''
  asientosSeleccionados.value=[]
  asientosOcupados.value=[]
  fechaViaje.value=''; empresa.value=''
  fechasDisponibles.value=[]

  cargarReportePorEmpresa()
}

const reportePorEmpresa = ref<Record<string,{fecha:string,ocupados:number}[]>>({})
const totalPorEmpresa = ref<Record<string,number>>({})

const cargarReportePorEmpresa = async () => {
  const { data } = await supabase.from('pasajes').select('fecha_viaje, empresa, aciento')
  if(!data) return

  const mapa: Record<string,{fecha:string,ocupados:number}[]> = {}
  const totalMap: Record<string,number> = {}

  empresas.forEach(e => {
    mapa[e.nombre] = []
    totalMap[e.nombre] = 0
  })

  data.forEach((p:any) => {
    if(!mapa[p.empresa]) return
    const fechaExistente = mapa[p.empresa].find(f=>f.fecha===p.fecha_viaje)
    if(fechaExistente){
      fechaExistente.ocupados +=1
    } else {
      mapa[p.empresa].push({fecha: p.fecha_viaje, ocupados:1})
    }
    totalMap[p.empresa] +=1
  })

  // Ordenar fechas
  Object.keys(mapa).forEach(emp=>{
    mapa[emp].sort((a,b)=>a.fecha.localeCompare(b.fecha))
  })

  reportePorEmpresa.value = mapa
  totalPorEmpresa.value = totalMap
}

const mostrarDetalleAsientos = async (empresaNombre:string, fecha:string) => {
  const { data } = await supabase.from('pasajes')
    .select('aciento')
    .eq('empresa', empresaNombre)
    .eq('fecha_viaje', fecha)

  detalleFecha.value = {
    empresa: empresaNombre,
    fecha,
    asientos: data?.map(p=>Number(p.aciento)) || []
  }
}

const generarPDF = (empresaNombre:string) => {
  const doc = new jsPDF()
  const reportes = reportePorEmpresa.value[empresaNombre]
  doc.setFontSize(18)
  doc.text(`Reporte de Pasajes - ${empresaNombre}`, 10, 10)

  let y = 20
  reportes.forEach(r=>{
    doc.setFontSize(14)
    doc.text(`Fecha: ${r.fecha}`, 10, y)
    y += 6
    doc.setFontSize(12)
    doc.text(`Asientos ocupados: ${r.ocupados}`, 12, y)
    y += 10
    if(y > 270){ doc.addPage(); y = 10 }
  })

  doc.setFontSize(14)
  doc.text(`Total Asientos Ocupados: ${totalPorEmpresa.value[empresaNombre]}`, 10, y)
  doc.save(`Reporte_${empresaNombre}.pdf`)
}

onMounted(()=>{ cargarReportePorEmpresa() })
</script>
