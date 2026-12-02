<script setup>
import Productos from './Tienda/ListaProductos/Productos.vue';
import Carrito from './Tienda/Carro/Carrito.vue';
import { ref, reactive, computed,  } from 'vue'
const productos =[
    {id: 1, nombre: 'Teclado', precio: 25},
    {id: 2, nombre: 'Ratón', precio: 15},
    {id: 3, nombre: 'Monitor', precio: 180}
]

const productoSelecionado=reactive([

])
</script>

<template>
  <Productos :productos="productos"/>
  <Carrito />
</template>

<style scoped>

</style>
