<script setup>
import { useProjectStore } from '../../stores/project'
import { useUIStore } from '../../stores/ui'
import { usePrefsStore } from '../../stores/prefs'
import { exportProjectJSON } from '../../lib/export'
import { MoonIcon, SunIcon, MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

const projectStore = useProjectStore()
const uiStore = useUIStore()
const prefsStore = usePrefsStore()

function toggleTheme() {
  prefsStore.setTheme(prefsStore.theme === 'dark' ? 'light' : 'dark')
}

function handleExport() {
  exportProjectJSON(projectStore.$state)
}
</script>

<template>
  <header class="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50 print:hidden">
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      
      <div class="flex items-center space-x-6">
        <router-link to="/" class="font-bold text-xl tracking-tight text-blue-600 dark:text-blue-400">
          NIST 800-171r3 Tracker
        </router-link>
        
        <nav v-if="projectStore.isLoaded && projectStore.project.orgName" class="hidden md:flex space-x-4">
          <router-link to="/familias" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Familias</router-link>
          <router-link to="/reportes" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Reportes</router-link>
          <router-link to="/configuracion" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Configuración</router-link>
        </nav>
      </div>

      <div class="flex items-center space-x-4">
        

        <div v-if="projectStore.isLoaded && projectStore.project.orgName" class="hidden md:flex items-center gap-4 flex-grow max-w-md mx-8">
          <button 
            @click="uiStore.toggleSearch()"
            class="w-full flex items-center justify-between px-3 py-1.5 bg-gray-100 dark:bg-gray-800 border border-transparent hover:border-gray-300 dark:hover:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 text-sm transition"
          >
            <div class="flex items-center gap-2">
              <MagnifyingGlassIcon class="w-4 h-4" />
              <span>Buscar control...</span>
            </div>
            <kbd class="hidden sm:block px-1.5 py-0.5 bg-white dark:bg-gray-900 border dark:border-gray-700 rounded text-[10px] font-bold shadow-sm">⌘K</kbd>
          </button>
        </div>

        <button @click="toggleTheme" class="p-2 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
          <MoonIcon v-if="prefsStore.theme === 'light'" class="w-5 h-5" />
          <SunIcon v-else class="w-5 h-5" />
        </button>

        <div v-if="projectStore.isLoaded && projectStore.project.orgName" class="flex items-center space-x-3 border-l border-gray-200 dark:border-gray-700 pl-4">
          <div class="text-xs font-medium px-2 py-1 rounded-full flex items-center space-x-1" 
               :class="{
                 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300': uiStore.saveStatus === 'saved',
                 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300': uiStore.saveStatus === 'saving',
                 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300': uiStore.saveStatus === 'error'
               }">
             <span>{{ uiStore.saveStatus === 'saved' ? 'Guardado' : (uiStore.saveStatus === 'saving' ? 'Guardando...' : 'Error') }}</span>
          </div>
          
          <button @click="handleExport" class="text-xs bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-3 rounded shadow-sm transition">
            Exportar
          </button>
        </div>
        
      </div>
    </div>
  </header>
</template>
