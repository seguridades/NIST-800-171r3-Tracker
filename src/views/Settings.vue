<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores/project'
import { exportProjectJSON } from '../lib/export'
import { ArrowDownTrayIcon, TrashIcon, ShieldCheckIcon, ShieldExclamationIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const projectStore = useProjectStore()

const newPassword = ref('')
const isSettingPassword = ref(false)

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

async function updateEncryption() {
  if (newPassword.value.length > 0 && newPassword.value.length < 4) {
    alert("La contraseña debe tener al menos 4 caracteres")
    return
  }
  
  isSettingPassword.value = true
  try {
    projectStore.setEncryption(newPassword.value || null)
    await projectStore.forceSave() // Force save to apply new encryption
    newPassword.value = ''
    alert("Configuración de seguridad actualizada")
  } catch (e) {
    alert("Error al actualizar la contraseña: " + e.message)
  } finally {
    isSettingPassword.value = false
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

    <!-- Encryption -->
    <div class="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-xl font-semibold mb-4 flex items-center gap-2" :class="projectStore.encryptionKey ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'">
        <ShieldCheckIcon v-if="projectStore.encryptionKey" class="w-6 h-6" />
        <ShieldExclamationIcon v-else class="w-6 h-6 text-yellow-500" />
        Seguridad Local (Cifrado)
      </h2>
      
      <div v-if="projectStore.encryptionKey" class="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Tu proyecto está actualmente <strong>cifrado (AES-GCM)</strong>. Para quitar la contraseña y dejarlo en texto plano en este navegador, deja el campo vacío y guarda. Para cambiarla, escribe una nueva.
      </div>
      <div v-else class="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Tu proyecto se guarda en texto plano en el navegador. Puedes definir una contraseña para cifrarlo.
      </div>

      <div class="mb-6 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-xs text-gray-500 dark:text-gray-400">
        <p class="font-semibold mb-1 flex items-center gap-1">
          <ShieldCheckIcon class="w-3 h-3" /> Info Técnica:
        </p>
        Utilizamos <strong>AES-GCM de 256 bits</strong> para el cifrado y <strong>PBKDF2</strong> (100,000 iteraciones) para derivar la llave. Tus datos se cifran localmente usando la Web Crypto API nativa antes de persistirse, garantizando que nadie pueda leerlos sin la contraseña correcta.
      </div>

      <form @submit.prevent="updateEncryption" class="flex items-end gap-4 max-w-sm">
        <!-- Hidden username field for accessibility/password managers -->
        <input type="text" name="username" autocomplete="username" value="auditor" class="hidden" aria-hidden="true" />
        <div class="flex-grow">
          <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Nueva Contraseña (o vacía para quitar)</label>
          <input v-model="newPassword" type="password" autocomplete="new-password" placeholder="***" class="w-full text-sm px-3 py-2 rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
        </div>
        <button type="submit" :disabled="isSettingPassword" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded transition">
          Aplicar
        </button>
      </form>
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
