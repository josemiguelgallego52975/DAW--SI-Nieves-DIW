import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUsuariosStore = defineStore('usuarios', () => {
  const usuarios= ref([
    {id: 1, dni: "12345678A", password: "123Abc"},
    {id: 2, dni: "22222222A", password: "Abc123"},
    ])

    function iniciarSesion(dniInput, passwordInput) {
    // .find() busca en usuarios.value el primero que cumpla ambas condiciones
    const encontrado = usuarios.value.find(
      u => u.dni === dniInput && u.password === passwordInput
    )

    if (encontrado) {
      usuarioLogueado.value = encontrado
      return true
    } else {
      alert("Datos incorrectos")
      return false
    }
  }
    return { usuarios, iniciarSesion }
})