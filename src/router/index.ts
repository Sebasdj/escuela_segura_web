import CasesView from '@/views/CasesView.vue'
import HomeView from '@/views/HomeView.vue'
import IncidentView from '@/views/IncidentView.vue'
import ReportView from '@/views/ReportView.vue'
import StudentView from '@/views/StudentView.vue'
import UserView from '@/views/UserView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const getTitleName = (name: string) => {
  return `${name ? name + ' - ' : ''}Escuela Segura`
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: '/', 
      component: HomeView, 
      meta: 
      { title: 'Inicio' }
    },
    { 
      path: '/estudiantes', 
      component: StudentView, 
      meta: 
      { title: 'Estudiantes' }
    },
    { 
      path: '/incidentes', 
      component: IncidentView, 
      meta: 
      { title: 'Incidentes' }
    },
    { 
      path: '/casos', 
      component: CasesView, 
      meta: 
      { title: 'Casos' }
    },
    { 
      path: '/usuarios', 
      component: UserView, 
      meta: 
      { title: 'Usuarios' }
    },
    { 
      path: '/reportes', 
      component: ReportView, 
      meta: 
      { title: 'Reportes' }
    },

  ],
})

router.beforeEach((to) => {
  document.title = getTitleName(to.meta.title as string)
})

export default router
