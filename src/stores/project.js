import { defineStore } from 'pinia';
import localforage from 'localforage';
import { encryptData, decryptData } from '../lib/crypto';

export const useProjectStore = defineStore('project', {
  state: () => ({
    schemaVersion: 1,
    exportedAt: null,
    lastSavedAt: null,
    isLoaded: false,
    
    // Encryption states
    isLocked: false,
    encryptionKey: null,
    _encryptedPayload: null, // Temporary storage before unlocking
    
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
      const totalEvaluated = Object.values(state.findings).filter(f => f.status !== 'not_assessed').length;
      return { totalEvaluated };
    }
  },
  
  actions: {
    async initFromStorage() {
      const data = await localforage.getItem('nist171-project');
      
      if (data) {
        if (data.encrypted) {
          // Data is encrypted, require unlock
          this.isLocked = true;
          this._encryptedPayload = data;
          this.isLoaded = true; // technically loaded, but locked
          return;
        } else if (data.schemaVersion) {
          // Plaintext data
          this.$patch(data);
        }
      }
      this.isLoaded = true;
    },
    
    async unlock(password) {
      if (!this.isLocked || !this._encryptedPayload) return;
      
      try {
        const decryptedData = await decryptData(this._encryptedPayload, password);
        this.$patch({
          ...decryptedData,
          isLocked: false,
          encryptionKey: password,
          _encryptedPayload: null
        });
        return true;
      } catch (err) {
        if (err.message === 'WRONG_PASSWORD') {
          throw new Error('Contraseña incorrecta');
        }
        throw err;
      }
    },

    setEncryption(password) {
      this.encryptionKey = password || null;
    },
    
    async forceSave() {
      // Don't save if it's currently locked
      if (this.isLocked) return;

      this.lastSavedAt = new Date().toISOString();
      const stateToSave = {
        schemaVersion: this.schemaVersion,
        exportedAt: this.exportedAt,
        lastSavedAt: this.lastSavedAt,
        project: this.project,
        findings: this.findings
      };
      
      if (this.encryptionKey) {
        const encryptedData = await encryptData(stateToSave, this.encryptionKey);
        await localforage.setItem('nist171-project', encryptedData);
      } else {
        await localforage.setItem('nist171-project', JSON.parse(JSON.stringify(stateToSave)));
      }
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
        findings: importedJSON.findings || importedJSON.project.findings
      });
      await this.forceSave();
    },

    async resetProject() {
      // Hard reset everything including encryption
      await localforage.removeItem('nist171-project');
      this.$reset();
      this.isLoaded = true;
      await this.forceSave();
    }
  }
});
