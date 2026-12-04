import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMovimientosStore = defineStore('movimientos', () => {
    const movimientos= ref([
        {idCuenta: 1, cantidad: 100, tipo: "Retiro"},
        {idCuenta: 1, cantidad: 130, tipo: "Deposito"},
        {idCuenta: 2, cantidad: 40, tipo: "Retiro"},
        {idCuenta: 2, cantidad: 20, tipo: "Deposito"},
        {idCuenta: 3, cantidad: 25, tipo: "Retiro"},
        {idCuenta: 3, cantidad: 200, tipo: "Deposito"},
        {idCuenta: 4, cantidad: 350, tipo: "Retiro"},
        {idCuenta: 4, cantidad: 50, tipo: "Deposito"},
    ])
    


    return { movimientos }
})