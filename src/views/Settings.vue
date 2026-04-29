<script setup>
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores/project'
import { exportProjectJSON } from '../lib/export'
import { ArrowDownTrayIcon, TrashIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const projectStore = useProjectStore()

function handleExport() {
  exportProjectJSON(projectStore.$state)
}

function handleReset() {
  const confirmed = confirm("¿Estás seguro de que quieres borrar todos los datos de este proyecto? Esta acción NO se puede deshacer. Por favor exporta primero si deseas guardar un backup.")
  if (confirmed) {
    projectStore.resetProject()
    router.push('/')
  }
}
</script>

<template>
  <div class="max-w-3xl mx-auto space-y-8 py-6">
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Configuración del Sistema</h1>
    </div>

    <!-- Export -->
    <div class="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-xl font-semibold mb-2">Respaldo y Exportación</h2>
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">Esta aplicación guarda los datos únicamente en tu navegador (IndexedDB). Es tu responsabilidad descargar el archivo JSON regularmente.</p>
      
      <div class="flex items-center gap-4">
        <button @click="handleExport" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded shadow flex items-center gap-2">
          <ArrowDownTrayIcon class="w-5 h-5" /> Exportar Proyecto a JSON
        </button>
        <span v-if="projectStore.exportedAt" class="text-sm text-gray-500">Última exportación: {{ new Date(projectStore.exportedAt).toLocaleString() }}</span>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="bg-red-50 dark:bg-red-900/10 shadow-sm rounded-xl border border-red-200 dark:border-red-900/30 p-6 mt-12">
      <h2 class="text-xl font-semibold text-red-700 dark:text-red-400 mb-2">Zona de Peligro</h2>
      <p class="text-sm text-red-600 dark:text-red-400 mb-6">Borrar los datos de la evaluación actual del navegador.</p>
      
      <button @click="handleReset" class="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded shadow flex items-center gap-2">
        <TrashIcon class="w-5 h-5" /> Borrar Proyecto
      </button>
    </div>
  </div>
</template>
