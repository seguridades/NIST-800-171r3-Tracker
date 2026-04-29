<script setup>
import { onMounted } from 'vue'
import { usePrefsStore } from './stores/prefs'
import { useProjectStore } from './stores/project'
import { usePersistence } from './composables/usePersistence'
import AppHeader from './components/layout/AppHeader.vue'
import UnlockModal from './components/controls/UnlockModal.vue'
import SearchModal from './components/ui/SearchModal.vue'

const prefsStore = usePrefsStore()
const projectStore = useProjectStore()
const { startAutosave } = usePersistence()

onMounted(async () => {
  await prefsStore.initFromStorage()
  await projectStore.initFromStorage()
  startAutosave()
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
    <AppHeader />
    <main class="flex-grow container mx-auto px-4 py-8 relative">
      <router-view />
      <UnlockModal />
      <SearchModal />
    </main>
  </div>
</template>
