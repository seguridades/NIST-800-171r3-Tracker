import { defineStore } from 'pinia';

export const useUIStore = defineStore('ui', {
  state: () => ({
    isDarkMode: false,
    isSidebarOpen: true,
    isSearchOpen: false,
    saveStatus: 'idle', // idle, saving, saved, error
    searchQuery: '',
    activeFilters: [], // array of status codes
  }),
  
  actions: {
    toggleSearch() {
      this.isSearchOpen = !this.isSearchOpen;
      if (!this.isSearchOpen) this.searchQuery = '';
    },
    setSearch(val) {
      this.isSearchOpen = val;
    },
    setSaveStatus(status) {
      this.saveStatus = status;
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
