import { defineStore } from 'pinia';
import localforage from 'localforage';

export const usePrefsStore = defineStore('prefs', {
  state: () => ({
    theme: 'system', // 'light', 'dark', 'system'
    isLoaded: false,
    lastExportReminderShown: null
  }),
  
  actions: {
    async initFromStorage() {
      const data = await localforage.getItem('nist171-prefs');
      if (data) {
        this.$patch(data);
      }
      this.isLoaded = true;
      this.applyTheme();
    },
    
    async forceSave() {
      await localforage.setItem('nist171-prefs', {
        theme: this.theme,
        lastExportReminderShown: this.lastExportReminderShown
      });
    },

    setTheme(theme) {
      this.theme = theme;
      this.applyTheme();
      this.forceSave();
    },

    applyTheme() {
      const isDark = 
        this.theme === 'dark' || 
        (this.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
        
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }
});
