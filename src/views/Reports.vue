<script setup>
import { computed } from 'vue'
import { useProjectStore } from '../stores/project'
import { useSeedStore } from '../stores/seed'
import { PrinterIcon } from '@heroicons/vue/24/outline'
import StatusPill from '../components/controls/StatusPill.vue'

const projectStore = useProjectStore()
const seedStore = useSeedStore()

const totalReqs = seedStore.requirements.length
const evaluatedReqs = computed(() => Object.values(projectStore.findings).filter(f => f.status !== 'not_assessed').length)
const notImplemented = computed(() => Object.values(projectStore.findings).filter(f => f.status === 'not_implemented' || f.status === 'partially_implemented').length)
const plannedReqs = computed(() => Object.values(projectStore.findings).filter(f => f.status === 'planned').length)

const progressPct = computed(() => totalReqs === 0 ? 0 : Math.round((evaluatedReqs.value / totalReqs) * 100))

// For print
function printReport() {
  window.print()
}
</script>

<template>
  <div class="max-w-5xl mx-auto space-y-8">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4 print:hidden">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Reportes y Dashboard</h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">Métricas globales y POA&M</p>
      </div>
      <button @click="printReport" class="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow font-medium">
        <PrinterIcon class="w-5 h-5" /> Imprimir / PDF
      </button>
    </div>

    <!-- Print Header -->
    <div class="hidden print:block mb-8 text-center border-b pb-6">
      <h1 class="text-2xl font-bold">Reporte de Evaluación NIST SP 800-171r3</h1>
      <h2 class="text-xl mt-2">{{ projectStore.project.orgName }}</h2>
      <p class="text-sm mt-1">Auditor: {{ projectStore.project.auditor.name }} ({{ projectStore.project.auditor.consultancy }})</p>
      <p class="text-sm mt-1">Fecha: {{ new Date().toLocaleDateString() }}</p>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 print:grid-cols-4">
      <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
        <div class="text-3xl font-bold text-blue-600 dark:text-blue-400">{{ progressPct }}%</div>
        <div class="text-sm text-gray-500 mt-1">Avance Global</div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
        <div class="text-3xl font-bold text-gray-900 dark:text-white">{{ totalReqs }}</div>
        <div class="text-sm text-gray-500 mt-1">Total Requisitos</div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
        <div class="text-3xl font-bold text-red-600 dark:text-red-400">{{ notImplemented }}</div>
        <div class="text-sm text-gray-500 mt-1">Gaps / No Cumple</div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
        <div class="text-3xl font-bold text-purple-600 dark:text-purple-400">{{ plannedReqs }}</div>
        <div class="text-sm text-gray-500 mt-1">En POA&M</div>
      </div>
    </div>

    <!-- Info del proyecto -->
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <h2 class="text-xl font-bold mb-4 border-b dark:border-gray-700 pb-2">Alcance del Sistema</h2>
      <p class="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">{{ projectStore.project.systemScope }}</p>
    </div>

    <!-- Resumen de Hallazgos por Familia (Simulado en MVP) -->
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <h2 class="text-xl font-bold mb-4 border-b dark:border-gray-700 pb-2">Resumen de Controles con Gaps</h2>
      <div class="space-y-4">
        <template v-for="(finding, reqId) in projectStore.findings" :key="reqId">
          <div v-if="finding.status !== 'implemented' && finding.status !== 'not_assessed' && finding.status !== 'not_applicable'" class="flex gap-4 items-start p-3 bg-gray-50 dark:bg-gray-750 rounded">
            <div class="flex-shrink-0 w-24">
              <span class="font-mono text-sm font-bold text-gray-700 dark:text-gray-300">{{ reqId }}</span>
            </div>
            <div class="flex-grow">
              <div class="mb-2"><StatusPill :status="finding.status" /></div>
              <p v-if="finding.gapNotes" class="text-sm text-gray-600 dark:text-gray-400"><strong>Gap:</strong> {{ finding.gapNotes }}</p>
            </div>
          </div>
        </template>
        <div v-if="notImplemented === 0 && plannedReqs === 0" class="text-gray-500 italic">No hay gaps identificados aún.</div>
      </div>
    </div>

  </div>
</template>

<style>
@media print {
  body {
    background-color: white !important;
    color: black !important;
  }
  .dark body {
    background-color: white !important;
    color: black !important;
  }
}
</style>
