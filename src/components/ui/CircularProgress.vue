<script setup>
import { computed } from 'vue'

const props = defineProps({
  progress: { type: Number, default: 0 }, // 0 to 100
  size: { type: Number, default: 48 },
  strokeWidth: { type: Number, default: 4 }
})

const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const offset = computed(() => circumference.value - (props.progress / 100) * circumference.value)

const color = computed(() => {
  if (props.progress === 100) return 'text-green-500'
  if (props.progress > 50) return 'text-blue-500'
  if (props.progress > 0) return 'text-yellow-500'
  return 'text-gray-300 dark:text-gray-700'
})
</script>

<template>
  <div class="relative flex items-center justify-center" :style="{ width: size + 'px', height: size + 'px' }">
    <svg 
      class="transform -rotate-90" 
      :width="size" 
      :height="size"
    >
      <!-- Background Circle -->
      <circle
        class="text-gray-100 dark:text-gray-800"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        fill="transparent"
        :r="radius"
        :cx="size / 2"
        :cy="size / 2"
      />
      <!-- Progress Circle -->
      <circle
        :class="[color, 'transition-all duration-700 ease-out']"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        fill="transparent"
        :r="radius"
        :cx="size / 2"
        :cy="size / 2"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="offset"
      />
    </svg>
    <div v-if="size > 40" class="absolute text-[10px] font-bold text-gray-700 dark:text-gray-300">
      {{ Math.round(progress) }}%
    </div>
  </div>
</template>
