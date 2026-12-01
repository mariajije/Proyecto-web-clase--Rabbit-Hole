import { ref } from 'vue'

export function useCarrusel(cantidad: number) {
  const indice = ref(0)

  function avanzar(paso: number) {
    if (cantidad > 0) indice.value = ((indice.value + paso) % cantidad + cantidad) % cantidad
  }

  function reiniciar() {
    indice.value = 0
  }

  return { indice, avanzar, reiniciar }
}
