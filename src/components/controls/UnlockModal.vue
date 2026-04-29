<script setup>
import { ref } from 'vue'
import { useProjectStore } from '../../stores/project'
import { LockClosedIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const projectStore = useProjectStore()
const password = ref('')
const error = ref('')
const isUnlocking = ref(false)

async function handleUnlock() {
  if (!password.value) return
  error.value = ''
  isUnlocking.value = true
  
  try {
    await projectStore.unlock(password.value)
  } catch (err) {
    error.value = err.message
  } finally {
    isUnlocking.value = false
  }
}

function handleReset() {
  const confirmed = confirm("⚠️ PELIGRO: Esto borrará TODOS los datos de la auditoría guardados en este navegador porque no puedes recuperarlos sin la contraseña. ¿Estás seguro de continuar?")
  if (confirmed) {
    projectStore.resetProject()
  }
}
</script>

<template>
  <div v-if="projectStore.isLocked" class="fixed inset-0 z-50 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md w-full p-8 border border-gray-200 dark:border-gray-700">
      
      <div class="flex justify-center mb-6">
        <div class="p-4 bg-blue-100 dark:bg-blue-900 rounded-full">
          <LockClosedIcon class="w-10 h-10 text-blue-600 dark:text-blue-300" />
        </div>
      </div>
      
      <h2 class="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">Proyecto Cifrado</h2>
      <p class="text-center text-gray-600 dark:text-gray-400 text-sm mb-6">
        Introduce tu contraseña para descifrar y acceder a los datos de la auditoría local.
      </p>

      <form @submit.prevent="handleUnlock" class="space-y-4">
        <!-- Hidden username field for accessibility/password managers -->
        <input type="text" name="username" autocomplete="username" value="auditor" class="hidden" aria-hidden="true" />
        <div>
          <input 
            v-model="password" 
            type="password" 
            required
            autocomplete="current-password"
            placeholder="Contraseña de descifrado..."
            class="w-full px-4 py-3 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" 
          />
        </div>
        
        <div v-if="error" class="p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-lg flex items-center gap-2">
          <ExclamationTriangleIcon class="w-5 h-5" /> {{ error }}
        </div>

        <button 
          type="submit" 
          :disabled="isUnlocking"
          class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow transition disabled:opacity-50"
        >
          {{ isUnlocking ? 'Descifrando...' : 'Desbloquear Proyecto' }}
        </button>
      </form>

      <div class="mt-8 text-center border-t border-gray-200 dark:border-gray-700 pt-6">
        <p class="text-xs text-gray-500 dark:text-gray-400 mb-2">¿Olvidaste tu contraseña? Como los datos nunca salen de tu dispositivo, no hay forma de recuperarlos.</p>
        <button @click="handleReset" class="text-xs font-medium text-red-600 dark:text-red-400 hover:underline">
          Borrar todos los datos y empezar de cero
        </button>
      </div>

    </div>
  </div>
</template>
