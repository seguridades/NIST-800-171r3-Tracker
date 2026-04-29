<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSeedStore } from '../stores/seed'
import { useProjectStore } from '../stores/project'
import StatusPill from '../components/controls/StatusPill.vue'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const seedStore = useSeedStore()
const projectStore = useProjectStore()

const familyCode = computed(() => route.params.code)
const family = computed(() => seedStore.families.find(f => f.code === familyCode.value))

const requirements = computed(() => {
  if (!family.value) return []
  return seedStore.getRequirementsByFamily(family.value.code).map(req => {
    const finding = projectStore.getFinding(req.id)
    return {
      ...req,
      status: finding.status,
    }
  })
})

function goToEdit(reqId) {
  router.push(`/requisitos/${reqId}`)
}

function goBack() {
  router.push('/familias')
}
</script>

<template>
  <div v-if="family" class="space-y-6 max-w-5xl mx-auto">
    <button @click="goBack" class="flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 mb-2">
      <ArrowLeftIcon class="w-4 h-4 mr-1" />
      Volver a Familias
    </button>

    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <div class="flex items-center gap-3 mb-2">
        <span class="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-bold px-3 py-1 rounded">
          {{ family.code }}
        </span>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">{{ family.name }}</h1>
      </div>
      <p class="text-gray-600 dark:text-gray-400">{{ family.description }}</p>
    </div>

    <div class="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <ul class="divide-y divide-gray-200 dark:divide-gray-700">
        <li 
          v-for="req in requirements" 
          :key="req.id"
          class="p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
          @click="goToEdit(req.id)"
        >
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <span class="font-mono text-sm font-semibold text-gray-500 dark:text-gray-400">{{ req.id }}</span>
              <StatusPill :status="req.status" />
            </div>
            <h3 class="text-gray-900 dark:text-gray-100 font-medium">{{ req.title || req.requirement.substring(0, 80) + '...' }}</h3>
          </div>
          
          <div class="flex-shrink-0">
            <button class="text-sm px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded font-medium transition">
              Evaluar
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>
  <div v-else class="text-center py-12">
    <h2 class="text-xl font-medium text-gray-500">Familia no encontrada</h2>
    <button @click="goBack" class="mt-4 text-blue-600 hover:underline">Volver</button>
  </div>
</template>
