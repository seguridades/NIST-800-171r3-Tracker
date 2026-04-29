import { defineStore } from 'pinia';
import localforage from 'localforage';

export const useProjectStore = defineStore('project', {
  state: () => ({
    schemaVersion: 1,
    exportedAt: null,
    lastSavedAt: null,
    isLoaded: false,
    
    project: {
      orgName: '',
      country: '',
      sector: '',
      representative: { name: '', role: '', email: '' },
      auditor: { name: '', email: '', consultancy: '' },
      systemScope: '',
      startedAt: new Date().toISOString().split('T')[0],
      notes: ''
    },
    
    findings: {}
  }),
  
  getters: {
    getFinding: (state) => (id) => {
      return state.findings[id] || {
        status: 'not_assessed',
        implementationNotes: '',
        gapNotes: '',
        naJustification: '',
        odpValues: [],
        objectivesEvaluated: [],
        evidenceRefs: [],
        remediation: []
      };
    },
    
    getGlobalProgress: (state) => {
      // We will calculate this based on findings. For MVP we leave it simple or pass it full state.
      const totalEvaluated = Object.values(state.findings).filter(f => f.status !== 'not_assessed').length;
      return { totalEvaluated };
    }
  },
  
  actions: {
    async initFromStorage() {
      const data = await localforage.getItem('nist171-project');
      if (data && data.schemaVersion) {
        this.$patch(data);
      }
      this.isLoaded = true;
    },
    
    async forceSave() {
      this.lastSavedAt = new Date().toISOString();
      const stateToSave = {
        schemaVersion: this.schemaVersion,
        exportedAt: this.exportedAt,
        lastSavedAt: this.lastSavedAt,
        project: this.project,
        findings: this.findings
      };
      await localforage.setItem('nist171-project', JSON.parse(JSON.stringify(stateToSave)));
    },
    
    updateFinding(id, payload) {
      if (!this.findings[id]) {
        this.findings[id] = this.getFinding(id);
      }
      this.findings[id] = { ...this.findings[id], ...payload, updatedAt: new Date().toISOString() };
    },

    async importData(importedJSON) {
      if (importedJSON.format !== 'nist171-tracker-export') throw new Error('FORMAT_INVALID');
      if (importedJSON.schemaVersion > this.schemaVersion) throw new Error('VERSION_TOO_NEW');
      
      this.$patch({
        exportedAt: importedJSON.exportedAt,
        project: importedJSON.project,
        findings: importedJSON.findings || importedJSON.project.findings // Adjust depending on export schema
      });
      await this.forceSave();
    },

    async resetProject() {
      this.$reset();
      this.isLoaded = true;
      await this.forceSave();
    }
  }
});
