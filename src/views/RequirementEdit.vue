<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSeedStore } from '../stores/seed'
import { useProjectStore } from '../stores/project'
import { ArrowLeftIcon, CheckIcon, DocumentIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const seedStore = useSeedStore()
const projectStore = useProjectStore()

const reqId = computed(() => route.params.id)
const requirement = computed(() => seedStore.getRequirementById(reqId.value))
const odps = computed(() => seedStore.getOdpsByRequirement(reqId.value))
const objectives = computed(() => seedStore.getObjectivesByRequirement(reqId.value))

const finding = ref(null)

const statusOptions = [
  { value: 'not_assessed', label: 'No Evaluado' },
  { value: 'implemented', label: 'Implementado' },
  { value: 'partially_implemented', label: 'Parcialmente Implementado' },
  { value: 'not_implemented', label: 'No Implementado' },
  { value: 'not_applicable', label: 'No Aplica' },
  { value: 'planned', label: 'Planeado (POA&M)' }
]

onMounted(() => {
  if (requirement.value) {
    // Clone finding to local state for editing
    finding.value = JSON.parse(JSON.stringify(projectStore.getFinding(reqId.value)))
    
    // Ensure all ODPs have an entry in finding
    odps.value.forEach(o => {
      if (!finding.value.odpValues.find(v => v.odpId === o.id)) {
        finding.value.odpValues.push({ odpId: o.id, value: '', justification: '' })
      }
    })
    
    // Ensure all objectives have an entry
    objectives.value.forEach(obj => {
      if (!finding.value.objectivesEvaluated.find(v => v.objectiveId === obj.id)) {
        finding.value.objectivesEvaluated.push({ objectiveId: obj.id, result: 'not_assessed', notes: '' })
      }
    })
  }
})

// Auto-save changes back to the store when local state changes
watch(finding, (newVal) => {
  if (newVal) {
    projectStore.updateFinding(reqId.value, newVal)
  }
}, { deep: true })

function goBack() {
  if (requirement.value) {
    router.push(`/familias/${requirement.value.familyCode}`)
  } else {
    router.push('/familias')
  }
}

function getObjectiveResultClass(result) {
  if (result === 'satisfied') return 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/30 dark:border-green-800'
  if (result === 'other_than_satisfied') return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-800'
  if (result === 'not_applicable') return 'text-blue-600 bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800'
  return 'text-gray-500 bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400'
}

function setObjectiveResult(idx, res) {
  finding.value.objectivesEvaluated[idx].result = res
}
</script>

<template>
  <div v-if="requirement && finding" class="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
    
    <!-- Left Column: Reference (Read-only) -->
    <div class="w-full md:w-5/12 space-y-6">
      <button @click="goBack" class="flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
        <ArrowLeftIcon class="w-4 h-4 mr-1" />
        Volver a la Familia
      </button>

      <div>
        <div class="text-sm font-bold text-gray-500 dark:text-gray-400 mb-1">{{ requirement.id }}</div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ requirement.title || 'Requisito de Seguridad' }}</h1>
      </div>

      <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-4 rounded-lg">
        <p class="text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">{{ requirement.requirement }}</p>
      </div>

      <details v-if="requirement.discussion" class="group bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <summary class="px-4 py-3 font-semibold cursor-pointer bg-gray-50 dark:bg-gray-750 text-gray-900 dark:text-white flex justify-between items-center">
          Discussion
          <span class="transition group-open:rotate-180">▼</span>
        </summary>
        <div class="p-4 text-gray-600 dark:text-gray-300 text-sm whitespace-pre-wrap">
          {{ requirement.discussion }}
        </div>
      </details>
    </div>

    <!-- Right Column: Evaluation (Editable) -->
    <div class="w-full md:w-7/12 space-y-6">
      
      <!-- Status -->
      <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <label class="block text-sm font-semibold text-gray-900 dark:text-white mb-3">Estado de Cumplimiento</label>
        <select v-model="finding.status" class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-blue-500 focus:border-blue-500 shadow-sm font-medium p-3">
          <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
        
        <div v-if="finding.status === 'not_applicable'" class="mt-4">
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
            <ExclamationTriangleIcon class="w-4 h-4 text-orange-500" /> Justificación (Requerida) *
          </label>
          <textarea v-model="finding.naJustification" required rows="3" class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
        </div>
      </div>

      <!-- ODPs -->
      <div v-if="odps.length > 0" class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4">
        <h3 class="font-semibold text-gray-900 dark:text-white">Organization-Defined Parameters (ODPs)</h3>
        <div v-for="(odp, idx) in odps" :key="odp.id" class="p-4 bg-gray-50 dark:bg-gray-750 rounded-lg border border-gray-200 dark:border-gray-700">
          <label class="block text-sm font-medium text-gray-900 dark:text-white mb-2">{{ odp.label }}</label>
          <p class="text-xs text-gray-500 mb-3">{{ odp.description }}</p>
          <div class="space-y-3">
            <input v-model="finding.odpValues[idx].value" placeholder="Valor definido..." type="text" class="w-full text-sm rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>
      </div>

      <!-- Assessment Objectives -->
      <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Assessment Objectives</h3>
        <ul class="space-y-3">
          <li v-for="(obj, idx) in objectives" :key="obj.id" class="p-3 border rounded-lg transition-colors duration-200" :class="getObjectiveResultClass(finding.objectivesEvaluated[idx].result)">
            <p class="text-sm font-medium mb-3">{{ obj.text }}</p>
            <div class="flex gap-2 text-sm">
              <button @click="setObjectiveResult(idx, 'satisfied')" :class="{'bg-green-600 text-white border-green-600': finding.objectivesEvaluated[idx].result === 'satisfied', 'bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-300': finding.objectivesEvaluated[idx].result !== 'satisfied'}" class="px-3 py-1.5 border rounded shadow-sm hover:bg-green-50 dark:hover:bg-green-900/50 transition">Cumple</button>
              <button @click="setObjectiveResult(idx, 'other_than_satisfied')" :class="{'bg-red-600 text-white border-red-600': finding.objectivesEvaluated[idx].result === 'other_than_satisfied', 'bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-300': finding.objectivesEvaluated[idx].result !== 'other_than_satisfied'}" class="px-3 py-1.5 border rounded shadow-sm hover:bg-red-50 dark:hover:bg-red-900/50 transition">No Cumple</button>
              <button @click="setObjectiveResult(idx, 'not_applicable')" :class="{'bg-blue-600 text-white border-blue-600': finding.objectivesEvaluated[idx].result === 'not_applicable', 'bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-300': finding.objectivesEvaluated[idx].result !== 'not_applicable'}" class="px-3 py-1.5 border rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/50 transition">N/A</button>
            </div>
            <input v-if="finding.objectivesEvaluated[idx].result !== 'not_assessed'" v-model="finding.objectivesEvaluated[idx].notes" placeholder="Notas de evaluación..." class="mt-3 w-full text-xs rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white bg-white shadow-sm p-2" />
          </li>
        </ul>
      </div>

      <!-- Notes -->
      <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Notas de Implementación</label>
          <textarea v-model="finding.implementationNotes" rows="3" placeholder="Describe cómo se cumple este requisito hoy..." class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Notas de Brecha (Gap)</label>
          <textarea v-model="finding.gapNotes" rows="2" placeholder="Qué falta para cumplir al 100%..." class="w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
        </div>
      </div>

      <!-- Evidence -->
      <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <div class="flex justify-between items-center mb-4">
          <h3 class="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <DocumentIcon class="w-5 h-5 text-blue-500" /> Evidencias Referenciadas
          </h3>
          <button @click="finding.evidenceRefs.push({ label: '', ref: '', notes: '' })" class="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium">+ Agregar</button>
        </div>
        
        <div v-if="finding.evidenceRefs.length === 0" class="text-sm text-gray-500 dark:text-gray-400 italic">No hay evidencias referenciadas.</div>
        
        <ul class="space-y-3">
          <li v-for="(ev, idx) in finding.evidenceRefs" :key="idx" class="flex gap-2 items-start">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 flex-grow">
              <input v-model="ev.label" placeholder="Nombre (ej. Política v3)" class="text-sm rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
              <input v-model="ev.ref" placeholder="Referencia (URL, ruta local...)" class="text-sm rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>
            <button @click="finding.evidenceRefs.splice(idx, 1)" class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded" title="Eliminar">×</button>
          </li>
        </ul>
      </div>

    </div>
  </div>
  <div v-else class="text-center py-12 text-gray-500">
    Cargando requisito...
  </div>
</template>
