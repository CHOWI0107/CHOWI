<template>
  <q-page padding>
    <q-card class="q-pa-lg" flat bordered>
      <div class="text-h6 q-mb-md">Crear Cupón</div>

      <q-form @submit.prevent="crearCupon">

        <!-- PRODUCTO -->
        <q-select
          v-model="form.product"
          :options="productos"
          option-value="id"
          option-label="code"
          filled
          emit-value
          map-options
          label="Producto"
          class="q-mb-md"
        />


        <!-- STORE DESTINO -->
        <q-select
          v-model="form.store"
          :options="stores"
          option-value="id"
          option-label="name"
          filled
          emit-value
          map-options
          label="Sucursal destino"
          class="q-mb-md"
        />

        <!-- STORE ORIGEN -->
        <q-select
          v-model="form.store_from"
          :options="storesFrom"
          option-value="id"
          option-label="name"
          filled
          emit-value
          map-options
          label="Sucursal origen"
          class="q-mb-md"
        />

        <!-- TYPE CUPÓN -->
        <q-select
          v-model="form.type_cupon"
          :options="tiposCupon"
          option-value="id"
          option-label="type"
          filled
          emit-value
          map-options
          label="Tipo de cupón"
          class="q-mb-md"
        />

        <!-- USUARIO -->
        <q-select
          v-model="form.user"
          :options="usuarios"
          option-value="id"
          option-label="name"
          filled
          emit-value
          map-options
          label="Usuario"
          class="q-mb-md"
        />

        <q-input v-model="form.monto" label="Monto" filled class="q-mb-md" />
        <q-input v-model="form.ticket" label="Ticket" filled class="q-mb-md" />
        <q-input v-model="form.cupon" label="Cupón" filled class="q-mb-md" />

        <q-btn
          type="submit"
          color="primary"
          label="Crear Cupón"
          class="full-width q-mt-md"
        />

      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'


const $q = useQuasar()

// Formulario inicial
const formInicial = {
  product: null,
  store: null,
  store_from: null,
  monto: '',
  ticket: '',
  cupon: '',
  type_cupon: null,
  user: null
}
const form = ref({ ...formInicial })

// Listas
const productos = ref([])
const stores = ref([])
const storesFrom = ref([])
const tiposCupon = ref([])
const usuarios = ref([])


// Cargar datos
onMounted(() => {
  cargarProductos()
  cargarStores()
  cargarStoresFrom()
  cargarTiposCupon()
  cargarUsuarios()
})

async function cargarProductos() { productos.value = (await api.get('/products')).data }
async function cargarStores() { stores.value = (await api.get('/stores/participa')).data }
async function cargarStoresFrom() { storesFrom.value = (await api.get('/stores/canjea')).data }
async function cargarTiposCupon() { tiposCupon.value = (await api.get('/typeCupons')).data }
async function cargarUsuarios() { usuarios.value = (await api.get('/users')).data }

// Limpiar formulario
function limpiarFormulario() { form.value = { ...formInicial } }

// Crear cupón
async function crearCupon() {
  try {
    await api.post('/cupones/created', form.value)
    $q.notify({ type: 'positive', message: 'Cupón creado correctamente' })
    limpiarFormulario()
  } catch {
    $q.notify({ type: 'negative', message: 'Error al crear cupón' })
  }
}

</script>
