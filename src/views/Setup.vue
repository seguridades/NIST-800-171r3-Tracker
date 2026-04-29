<script setup>
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores/project'
import { CheckIcon, BuildingOfficeIcon, UserIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const projectStore = useProjectStore()

function saveAndContinue() {
  // Basica validacion
  if (!projectStore.project.orgName || !projectStore.project.systemScope) {
    alert("El Nombre de la Organización y el Alcance del Sistema son obligatorios.")
    return
  }
  projectStore.forceSave()
  router.push('/familias')
}
</script>

<template>
  <div class="max-w-3xl mx-auto py-6">
    <div class="mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Configuración del Proyecto</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">Introduce los detalles de la organización y el alcance del sistema a auditar.</p>
    </div>

    <form @submit.prevent="saveAndContinue" class="space-y-8">
      
      <!-- Organización -->
      <div class="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 class="text-xl font-semibold mb-4 flex items-center gap-2">
          <BuildingOfficeIcon class="w-6 h-6 text-blue-500" />
          Organización Auditada
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre de la Organización *</label>
            <input v-model="projectStore.project.orgName" required type="text" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">País / Región</label>
            <input v-model="projectStore.project.country" type="text" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sector</label>
            <input v-model="projectStore.project.sector" type="text" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>
      </div>

      <!-- Auditor -->
      <div class="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 class="text-xl font-semibold mb-4 flex items-center gap-2">
          <UserIcon class="w-6 h-6 text-blue-500" />
          Auditor / Consultor
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre Completo *</label>
            <input v-model="projectStore.project.auditor.name" required type="text" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input v-model="projectStore.project.auditor.email" type="email" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Empresa / Consultora</label>
            <input v-model="projectStore.project.auditor.consultancy" type="text" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>
      </div>

      <!-- Scope -->
      <div class="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 class="text-xl font-semibold mb-4">Alcance de la Auditoría</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sistemas en Alcance *</label>
            <textarea v-model="projectStore.project.systemScope" required rows="4" placeholder="Describe los componentes que procesan, almacenan o transmiten CUI..." class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notas Adicionales</label>
            <textarea v-model="projectStore.project.notes" rows="2" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
          </div>
        </div>
      </div>

      <div class="flex justify-end pt-4">
        <button type="submit" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition flex items-center gap-2">
          <CheckIcon class="w-5 h-5" />
          Guardar y Continuar
        </button>
      </div>

    </form>
  </div>
</template>
