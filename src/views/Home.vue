<script setup>
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores/project'
import { ArrowRightIcon, ArrowDownTrayIcon, DocumentTextIcon, ShieldCheckIcon, LockClosedIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const projectStore = useProjectStore()

function startNew() {
  router.push('/setup')
}

function triggerImport() {
  document.getElementById('import-file').click()
}

async function handleImport(event) {
  const file = event.target.files[0]
  if (!file) return
  
  try {
    const text = await file.text()
    const json = JSON.parse(text)
    await projectStore.importData(json)
    router.push('/familias')
  } catch (e) {
    alert('Error al importar el archivo: ' + e.message)
  }
  event.target.value = ''
}
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-12">
    
    <!-- Hero Section -->
    <div class="text-center space-y-6 pt-8">
      <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
        NIST SP 800-171r3 Tracker
      </h1>
      <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Herramienta local, privada y segura para auditores y consultores. Evalúa el cumplimiento normativo de Controlled Unclassified Information (CUI) en organizaciones no federales.
      </p>
      
      <div class="flex justify-center gap-4 pt-4">
        <button v-if="projectStore.isLoaded && projectStore.project.orgName" @click="router.push('/familias')" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition flex items-center gap-2">
          Continuar Auditoría
          <ArrowRightIcon class="w-5 h-5" />
        </button>
        <template v-else>
          <button @click="startNew" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition flex items-center gap-2">
            Empezar Nueva Auditoría
            <ArrowRightIcon class="w-5 h-5" />
          </button>
          
          <button @click="triggerImport" class="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold rounded-lg shadow-sm transition flex items-center gap-2">
            Importar JSON
            <ArrowDownTrayIcon class="w-5 h-5" />
          </button>
          <input type="file" id="import-file" accept=".json" class="hidden" @change="handleImport" />
        </template>
      </div>
    </div>

    <!-- Info Section -->
    <div class="grid md:grid-cols-2 gap-8">
      <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div class="flex items-center gap-3 mb-4">
          <div class="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <DocumentTextIcon class="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">¿Qué es el NIST SP 800-171r3?</h2>
        </div>
        <p class="text-gray-600 dark:text-gray-300 mb-4">
          Es el estándar publicado por el Instituto Nacional de Estándares y Tecnología de EE.UU. para proteger la Información Controlada No Clasificada (CUI) en sistemas y organizaciones no federales.
        </p>
        <p class="text-gray-600 dark:text-gray-300">
          Esta herramienta no sustituye la lectura y comprensión del documento normativo oficial.
        </p>
      </div>

      <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Anatomía de un Control</h2>
        <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <li><strong class="text-gray-900 dark:text-white">ID:</strong> Formato <code class="bg-gray-100 dark:bg-gray-700 px-1 rounded">03.XX.YY</code> (Familia.Requisito)</li>
          <li><strong class="text-gray-900 dark:text-white">Requirement:</strong> Texto normativo que debe cumplirse.</li>
          <li><strong class="text-gray-900 dark:text-white">Assessment Objectives:</strong> Criterios específicos de evaluación (SP 800-171A).</li>
          <li><strong class="text-gray-900 dark:text-white">ODPs:</strong> Parámetros Definidos por la Organización que completan el requisito.</li>
        </ul>
      </div>
    </div>

    <!-- Official Links -->
    <div class="bg-gray-100 dark:bg-gray-800/50 p-6 rounded-xl">
      <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Recursos Oficiales</h2>
      <div class="grid sm:grid-cols-2 gap-4">
        <a href="https://csrc.nist.gov/pubs/sp/800/171/r3/final" target="_blank" class="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2">
          Publicación SP 800-171r3 (Oficial)
        </a>
        <a href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r3.pdf" target="_blank" class="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2">
          PDF SP 800-171r3
        </a>
        <a href="https://csrc.nist.gov/pubs/sp/800/171/a/r3/final" target="_blank" class="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2">
          Procedimientos de Evaluación (171A)
        </a>
        <a href="https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_171_3_0_0/home" target="_blank" class="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2">
          Catálogo CPRT (JSON)
        </a>
      </div>
    </div>

    <!-- Privacy Banner -->
    <div class="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 flex flex-col md:flex-row gap-4 items-start md:items-center mt-12">
      <div class="p-3 bg-blue-100 dark:bg-blue-800 rounded-full flex-shrink-0">
        <ShieldCheckIcon class="w-8 h-8 text-blue-600 dark:text-blue-300" />
      </div>
      <div>
        <h2 class="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
          Privacidad y Seguridad Offline <LockClosedIcon class="w-4 h-4 text-gray-500" />
        </h2>
        <p class="text-gray-700 dark:text-gray-300 text-sm mt-1">
          <strong>Tus datos nunca salen de tu navegador.</strong> Esta herramienta opera 100% de manera local. Ningún servidor externo recibe o procesa la información de tu auditoría. Además, los datos almacenados localmente pueden protegerse mediante <strong>Cifrado AES-GCM</strong>.
        </p>
        <div class="mt-4 pt-4 border-t border-blue-100 dark:border-blue-900/30 flex justify-end">
          <a href="/nist-tracker-offline.zip" download class="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition">
            <ArrowDownTrayIcon class="w-4 h-4" /> Descargar App para Uso Offline (ZIP)
          </a>
        </div>
      </div>
    </div>
    
  </div>
</template>
