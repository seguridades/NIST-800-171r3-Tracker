<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSeedStore } from '../stores/seed'
import { useProjectStore } from '../stores/project'
import StatusPill from '../components/controls/StatusPill.vue'

const router = useRouter()
const seedStore = useSeedStore()
const projectStore = useProjectStore()

const familiesWithStats = computed(() => {
  return seedStore.families.map(family => {
    const reqs = seedStore.getRequirementsByFamily(family.code)
    const total = reqs.length
    
    // Calculate evaluated
    let evaluatedCount = 0
    let notAssessedCount = 0
    const statusCounts = {}
    
    reqs.forEach(r => {
      const finding = projectStore.getFinding(r.id)
      statusCounts[finding.status] = (statusCounts[finding.status] || 0) + 1
      if (finding.status === 'not_assessed') {
        notAssessedCount++
      } else {
        evaluatedCount++
      }
    })
    
    return {
      ...family,
      total,
      evaluated: evaluatedCount,
      progressPct: total === 0 ? 0 : Math.round((evaluatedCount / total) * 100),
      statusCounts
    }
  })
})

const overallProgress = computed(() => {
  const total = seedStore.requirements.length
  const evaluated = familiesWithStats.value.reduce((acc, f) => acc + f.evaluated, 0)
  return total === 0 ? 0 : Math.round((evaluated / total) * 100)
})

function goToFamily(code) {
  router.push(`/familias/${code}`)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Familias de Requisitos</h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">NIST SP 800-171r3</p>
      </div>
      
      <!-- Resumen global -->
      <div class="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex items-center gap-4">
        <div class="text-sm text-gray-500 dark:text-gray-400">Progreso Global</div>
        <div class="flex items-center gap-2">
          <div class="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div class="h-full bg-blue-500 transition-all duration-500" :style="`width: ${overallProgress}%`"></div>
          </div>
          <span class="font-bold text-gray-900 dark:text-white">{{ overallProgress }}%</span>
        </div>
      </div>
    </div>

    <!-- Grid de Familias -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="family in familiesWithStats" 
        :key="family.code"
        @click="goToFamily(family.code)"
        class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 transition cursor-pointer p-5 flex flex-col h-full"
      >
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-center gap-2">
            <span class="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-bold px-2 py-1 rounded">
              {{ family.code }}
            </span>
            <h2 class="font-bold text-gray-900 dark:text-white line-clamp-1" :title="family.name">
              {{ family.name }}
            </h2>
          </div>
        </div>
        
        <p class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 flex-grow">
          {{ family.description }}
        </p>
        
        <div class="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <div class="flex justify-between text-sm mb-1">
            <span class="text-gray-500 dark:text-gray-400">Evaluados</span>
            <span class="font-medium text-gray-900 dark:text-white">{{ family.evaluated }} / {{ family.total }}</span>
          </div>
          <div class="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden flex">
            <div class="h-full bg-blue-500" :style="`width: ${family.progressPct}%`"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
