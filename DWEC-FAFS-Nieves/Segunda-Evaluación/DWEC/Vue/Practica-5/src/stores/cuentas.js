import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCuentasStore = defineStore('cuentas', () => {
    const cuentas= ref([
        {id: 1, numeroCuenta: 123456789, dniPropietario: "12345678A", saldo: 200},
        {id: 2, numeroCuenta: 987654321, dniPropietario: "22222222A", saldo: 300},
        {id: 3, numeroCuenta: 876543210, dniPropietario: "22222222A", saldo: 1000},
        {id: 4, numeroCuenta: 234567890, dniPropietario: "12345678A", saldo: 1},
    ])
    function ingresar(cantidad){
        cuentas.saldo = cuentas.saldo + cantidad;
    }
    function retirar(cantidad){
        cuentas.saldo = cuentas.saldo - cantidad;
    }
    return { cuentas, ingresar, retirar }
})