import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Setup from '../views/Setup.vue'
import FamiliesIndex from '../views/FamiliesIndex.vue'
import FamilyDetail from '../views/FamilyDetail.vue'
import RequirementEdit from '../views/RequirementEdit.vue'
import Reports from '../views/Reports.vue'
import Settings from '../views/Settings.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/setup',
    name: 'Setup',
    component: Setup
  },
  {
    path: '/familias',
    name: 'FamiliesIndex',
    component: FamiliesIndex
  },
  {
    path: '/familias/:code',
    name: 'FamilyDetail',
    component: FamilyDetail
  },
  {
    path: '/requisitos/:id',
    name: 'RequirementEdit',
    component: RequirementEdit
  },
  {
    path: '/reportes',
    name: 'Reports',
    component: Reports
  },
  {
    path: '/configuracion',
    name: 'Settings',
    component: Settings
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
