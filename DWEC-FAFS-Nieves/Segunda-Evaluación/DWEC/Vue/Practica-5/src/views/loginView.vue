<script setup>
import { useUsuariosStore } from '@/stores/usuarios';
import { ref } from 'vue' 

const store = useUsuariosStore()

const dni = ref("")
const password = ref("")

function login() {
  // Llamamos a la función del store pasando los .value de los inputs
  const accesoCorrecto = store.iniciarSesion(dni.value, password.value)

  if (accesoCorrecto) {
    alert("¡Bienvenido a tu banca online!")
    // router.push('/cuenta') // <-- Aquí iría la ruta a la que quieras redirigir
  }
}
</script>


<template>
    <h1>Acceso a tu banca online</h1>
    <p>
        <label for="dni">Dni: </label>
        <input type="text" name="dni" id="dni" v-model="dni">
    </p>

    <p>
        <label for="password">Contraseña: </label>
        <input type="password" name="password" id="password" v-model="password">     
    </p>

    <p><button type="submit" @click="login">Iniciar sesión</button></p>
    <img src="" alt="Publicidad">
</template>