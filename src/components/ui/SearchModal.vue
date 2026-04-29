<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUIStore } from '../../stores/ui'
import { useSeedStore } from '../../stores/seed'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const uiStore = useUIStore()
const seedStore = useSeedStore()

const searchInput = ref(null)
const query = ref('')

const filteredResults = computed(() => {
  if (!query.value || query.value.length < 2) return []
  
  const q = query.value.toLowerCase()
  return seedStore.requirements.filter(req => 
    req.id.includes(q) || 
    req.title.toLowerCase().includes(q) ||
    req.requirement.toLowerCase().includes(q)
  ).slice(0, 10) // Limit to 10 results
})

function close() {
  uiStore.setSearch(false)
  query.value = ''
}

function navigateTo(reqId) {
  router.push(`/requisitos/${reqId}`)
  close()
}

// Global keyboard listener
function handleKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    uiStore.toggleSearch()
  }
  if (e.key === 'Escape' && uiStore.isSearchOpen) {
    close()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

// Auto-focus when opened
import { watch } from 'vue'
watch(() => uiStore.isSearchOpen, (isOpen) => {
  if (isOpen) {
    setTimeout(() => {
      searchInput.value?.focus()
    }, 100)
  }
})
</script>

<template>
  <Transition name="fade">
    <div v-if="uiStore.isSearchOpen" class="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6 md:pt-32">
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" @click="close"></div>
      
      <!-- Modal Content -->
      <div class="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
        
        <!-- Search Input -->
        <div class="flex items-center p-4 border-b border-gray-100 dark:border-gray-700">
          <MagnifyingGlassIcon class="w-6 h-6 text-gray-400 mr-3" />
          <input 
            ref="searchInput"
            v-model="query"
            type="text"
            placeholder="Buscar por ID (03.01.01) o título..."
            class="flex-grow bg-transparent border-none focus:ring-0 text-lg text-gray-900 dark:text-white placeholder-gray-400"
            @keydown.enter="filteredResults.length > 0 && navigateTo(filteredResults[0].id)"
          />
          <button @click="close" class="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-400">
            <XMarkIcon class="w-5 h-5" />
          </button>
        </div>

        <!-- Results -->
        <div class="max-h-[60vh] overflow-y-auto">
          <div v-if="query.length >= 2 && filteredResults.length === 0" class="p-8 text-center text-gray-500">
            No se encontraron resultados para "{{ query }}"
          </div>
          
          <div v-else-if="query.length < 2" class="p-6 text-center text-gray-400 text-sm">
            Escribe al menos 2 caracteres para buscar...
          </div>

          <ul v-else class="divide-y divide-gray-50 dark:divide-gray-750">
            <li v-for="req in filteredResults" :key="req.id">
              <button 
                @click="navigateTo(req.id)"
                class="w-full text-left p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 flex items-start gap-4 transition"
              >
                <span class="font-mono text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40 px-2 py-0.5 rounded flex-shrink-0">
                  {{ req.id }}
                </span>
                <div>
                  <h4 class="font-medium text-gray-900 dark:text-white">{{ req.title || 'Sin Título' }}</h4>
                  <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">{{ req.requirement }}</p>
                </div>
              </button>
            </li>
          </ul>
        </div>

        <!-- Footer -->
        <div class="p-3 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-between text-[10px] text-gray-400 font-medium">
          <div class="flex gap-4">
            <span><kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-sm mr-1">Enter</kbd> seleccionar</span>
            <span><kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-sm mr-1">Esc</kbd> cerrar</span>
          </div>
          <div>97 controles indexados</div>
        </div>

      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>
