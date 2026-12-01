<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { Button } from '@/components/ui/button'

defineProps<{
  posicion: number
  total: number
  etiqueta: string
  circular?: boolean
}>()
const emit = defineEmits<{ cambiar: [paso: number] }>()
</script>

<template>
  <div role="group" :aria-label="etiqueta" class="flex flex-wrap items-center justify-between gap-2 p-3">
    <Button type="button" variant="outline" class="border-[#98627b] bg-[#2b1721] text-rose-100 hover:bg-[#663b50] hover:text-rose-50" :disabled="!circular && posicion === 1" @click="emit('cambiar', -1)">
      <ChevronLeft aria-hidden="true" /> Anterior
    </Button>
    <span aria-live="polite">{{ posicion }} / {{ total }}</span>
    <Button type="button" variant="outline" class="border-[#98627b] bg-[#2b1721] text-rose-100 hover:bg-[#663b50] hover:text-rose-50" :disabled="!circular && posicion === total" @click="emit('cambiar', 1)">
      Siguiente <ChevronRight aria-hidden="true" />
    </Button>
  </div>
</template>
