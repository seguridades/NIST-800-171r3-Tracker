import { slugify } from './slug';
import seedManifest from '../data/seed/manifest.js';
import { useProjectStore } from '../stores/project';

export function exportProjectJSON(projectStoreData) {
  const orgSlug = slugify(projectStoreData.project?.orgName || 'untitled');
  const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
  const fileName = `nist171-${orgSlug}-${dateStr}.json`;

  const exportData = {
    format: 'nist171-tracker-export',
    schemaVersion: projectStoreData.schemaVersion,
    exportedAt: new Date().toISOString(),
    appVersion: '0.1.0',
    seed: seedManifest,
    project: projectStoreData.project,
    findings: projectStoreData.findings
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  // Update export date in store
  const store = useProjectStore();
  store.$patch({ exportedAt: exportData.exportedAt });
  store.forceSave();
}

export function validateImport(json) {
  if (json?.format !== 'nist171-tracker-export') {
    throw new Error('El archivo no es un export válido de la aplicación.');
  }
  if (typeof json.schemaVersion !== 'number') {
    throw new Error('El archivo no tiene una versión de esquema válida.');
  }
  // If we had migrations we would run them here
  return json;
}
