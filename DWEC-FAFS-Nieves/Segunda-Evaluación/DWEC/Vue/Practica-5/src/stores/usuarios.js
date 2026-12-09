import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUsuariosStore = defineStore('usuarios', () => {
  const usuarios= ref([
    {id: 1, dni: "12345678A", password: "123Abc"},
    {id: 2, dni: "22222222A", password: "Abc123"},
  ])

  const encontrado=ref(null)

  function iniciarSesion(dniInput, passwordInput) {
    const usuario = usuarios.value.find(
      u => u.dni === dniInput && u.password === passwordInput
    )
    encontrado.value = usuario !== undefined
  
  }
    return { usuarios, iniciarSesion, encontrado}
})