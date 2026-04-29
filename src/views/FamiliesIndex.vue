<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSeedStore } from '../stores/seed'
import { useProjectStore } from '../stores/project'
import { MagnifyingGlassIcon, FunnelIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'
import CircularProgress from '../components/ui/CircularProgress.vue'

const router = useRouter()
const seedStore = useSeedStore()
const projectStore = useProjectStore()

const search = ref('')
const filter = ref('all') // all, gaps, completed

const familiesWithStats = computed(() => {
  return seedStore.families.map(family => {
    const familyReqs = seedStore.requirements.filter(r => r.familyCode === family.code)
    const total = familyReqs.length
    
    let implemented = 0
    let gaps = 0
    let evaluated = 0
    
    familyReqs.forEach(req => {
      const finding = projectStore.findings[req.id]
      if (finding && finding.status !== 'not_assessed') {
        evaluated++
        if (finding.status === 'implemented') {
          implemented++
        } else if (finding.status === 'not_implemented' || finding.status === 'partially_implemented') {
          gaps++
        }
      }
    })
    
    const progress = total === 0 ? 0 : (evaluated / total) * 100
    
    return {
      ...family,
      total,
      evaluated,
      implemented,
      gaps,
      progress
    }
  })
})

const filteredFamilies = computed(() => {
  let result = familiesWithStats.value
  
  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(f => f.name.toLowerCase().includes(q) || f.code.includes(q))
  }
  
  if (filter.value === 'gaps') {
    result = result.filter(f => f.gaps > 0)
  } else if (filter.value === 'completed') {
    result = result.filter(f => f.progress === 100)
  }
  
  return result
})

function goToFamily(code) {
  router.push(`/familias/${code}`)
}

// Bento classes based on index or code
function getBentoClasses(index, code) {
  // Logic to make some cards larger
  if (index === 0 || code === '01' || code === '05') {
    return 'md:col-span-2 md:row-span-1 lg:col-span-2'
  }
  return 'col-span-1'
}
</script>

<template>
  <div class="space-y-8">
    
    <!-- Header & Search -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Familias de Requisitos</h1>
        <p class="text-gray-600 dark:text-gray-400 mt-1">Explora los 97 controles organizados por dominios de seguridad.</p>
      </div>
      
      <div class="relative max-w-sm w-full">
        <MagnifyingGlassIcon class="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          v-model="search"
          type="text" 
          placeholder="Filtrar por nombre o código..." 
          class="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
    </div>

    <!-- Filters Bar -->
    <div class="flex items-center gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
      <button 
        @click="filter = 'all'"
        :class="[filter === 'all' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700']"
        class="px-4 py-1.5 rounded-md text-sm font-medium transition"
      >
        Todas
      </button>
      <button 
        @click="filter = 'gaps'"
        :class="[filter === 'gaps' ? 'bg-white dark:bg-gray-700 shadow-sm text-red-600 dark:text-red-400' : 'text-gray-500 hover:text-gray-700']"
        class="px-4 py-1.5 rounded-md text-sm font-medium transition flex items-center gap-2"
      >
        <ExclamationTriangleIcon class="w-4 h-4" /> Con Gaps
      </button>
      <button 
        @click="filter = 'completed'"
        :class="[filter === 'completed' ? 'bg-white dark:bg-gray-700 shadow-sm text-green-600 dark:text-green-400' : 'text-gray-500 hover:text-gray-700']"
        class="px-4 py-1.5 rounded-md text-sm font-medium transition flex items-center gap-2"
      >
        <CheckCircleIcon class="w-4 h-4" /> Completadas
      </button>
    </div>

    <!-- Bento Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-auto gap-4">
      <div 
        v-for="(family, index) in filteredFamilies" 
        :key="family.code"
        @click="goToFamily(family.code)"
        :class="getBentoClasses(index, family.code)"
        class="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer flex flex-col justify-between"
      >
        <div>
          <div class="flex justify-between items-start mb-4">
            <span class="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">
              {{ family.code }}
            </span>
            <CircularProgress :progress="family.progress" :size="44" />
          </div>
          
          <h2 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {{ family.name }}
          </h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
            {{ family.description }}
          </p>
        </div>

        <div class="mt-6 flex items-center justify-between">
          <div class="flex -space-x-1">
            <div class="text-xs font-medium text-gray-500 dark:text-gray-400">
              <span class="text-gray-900 dark:text-gray-100 font-bold">{{ family.evaluated }}</span> / {{ family.total }} requisitos
            </div>
          </div>
          <div v-if="family.gaps > 0" class="flex items-center gap-1 text-red-500 text-xs font-bold bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
            <ExclamationTriangleIcon class="w-3.5 h-3.5" /> {{ family.gaps }} Gaps
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredFamilies.length === 0" class="py-20 text-center bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
      <FunnelIcon class="w-12 h-12 text-gray-300 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-gray-900 dark:text-white">No hay familias que coincidan</h3>
      <p class="text-gray-500 mt-1">Prueba a ajustar tus filtros o búsqueda.</p>
      <button @click="search = ''; filter = 'all'" class="mt-4 text-blue-600 font-medium hover:underline">Limpiar todo</button>
    </div>

  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>
