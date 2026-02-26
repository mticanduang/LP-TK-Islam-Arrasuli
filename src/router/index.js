import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PendaftaranView from '../views/PendaftaranView.vue'
import BiayaView from '../views/BiayaView.vue'
import BrosurView from '../views/BrosurView.vue'
import ProgramView from '../views/ProgramView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/program',
      name: 'program',
      component: ProgramView
    },
    {
      path: '/pendaftaran',
      name: 'pendaftaran',
      component: PendaftaranView
    },
    {
      path: '/biaya',
      name: 'biaya',
      component: BiayaView
    },
    {
      path: '/brosur',
      name: 'brosur',
      component: BrosurView
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
