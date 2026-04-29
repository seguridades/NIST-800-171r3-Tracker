import { defineStore } from 'pinia';

export const useUIStore = defineStore('ui', {
  state: () => ({
    searchQuery: '',
    isGlobalSearchOpen: false,
    activeFilters: [], // array of status codes
    saveStatus: 'saved', // 'saved', 'saving', 'error'
  }),
  
  actions: {
    setSaveStatus(status) {
      this.saveStatus = status;
    },
    toggleSearch() {
      this.isGlobalSearchOpen = !this.isGlobalSearchOpen;
      if (this.isGlobalSearchOpen) {
        setTimeout(() => {
          document.getElementById('global-search-input')?.focus();
        }, 100);
      } else {
        this.searchQuery = '';
      }
    },
    toggleFilter(status) {
      const idx = this.activeFilters.indexOf(status);
      if (idx > -1) {
        this.activeFilters.splice(idx, 1);
      } else {
        this.activeFilters.push(status);
      }
    },
    clearFilters() {
      this.activeFilters = [];
    }
  }
});
