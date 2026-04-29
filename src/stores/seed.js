import { defineStore } from 'pinia';
import familiesData from '../data/seed/families.js';
import requirementsData from '../data/seed/requirements.js';
import odpsData from '../data/seed/odps.js';
import assessmentObjectivesData from '../data/seed/assessment-objectives.js';

export const useSeedStore = defineStore('seed', {
  state: () => ({
    families: familiesData,
    requirements: requirementsData,
    odps: odpsData,
    assessmentObjectives: assessmentObjectivesData,
  }),
  
  getters: {
    getRequirementsByFamily: (state) => (familyCode) => {
      return state.requirements.filter(r => r.familyCode === familyCode);
    },
    getRequirementById: (state) => (id) => {
      return state.requirements.find(r => r.id === id);
    },
    getOdpsByRequirement: (state) => (reqId) => {
      return state.odps.filter(o => o.requirementId === reqId);
    },
    getObjectivesByRequirement: (state) => (reqId) => {
      return state.assessmentObjectives.filter(a => a.requirementId === reqId);
    }
  }
});
