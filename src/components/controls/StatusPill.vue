<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true
  }
})

const statusConfig = {
  not_assessed: { label: 'No Evaluado', class: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' },
  implemented: { label: 'Implementado', class: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  partially_implemented: { label: 'Parcial', class: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
  not_implemented: { label: 'No Implementado', class: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
  not_applicable: { label: 'N/A', class: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
  planned: { label: 'Planeado (POA&M)', class: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' }
}

const config = computed(() => statusConfig[props.status] || statusConfig.not_assessed)
</script>

<template>
  <span :class="['px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap', config.class]">
    {{ config.label }}
  </span>
</template>
