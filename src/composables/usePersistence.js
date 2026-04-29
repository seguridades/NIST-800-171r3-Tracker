import { watch } from 'vue';
import { useProjectStore } from '../stores/project';
import { useUIStore } from '../stores/ui';

let saveTimeout = null;

export function usePersistence() {
  const projectStore = useProjectStore();
  const uiStore = useUIStore();

  function startAutosave() {
    // Watch for deep changes in project or findings
    watch(
      () => [projectStore.project, projectStore.findings],
      () => {
        if (!projectStore.isLoaded) return;
        
        uiStore.setSaveStatus('saving');
        
        if (saveTimeout) clearTimeout(saveTimeout);
        
        saveTimeout = setTimeout(async () => {
          try {
            await projectStore.forceSave();
            uiStore.setSaveStatus('saved');
          } catch (e) {
            console.error('Error al guardar automáticamente:', e);
            uiStore.setSaveStatus('error');
          }
        }, 500);
      },
      { deep: true }
    );
  }

  return { startAutosave };
}
