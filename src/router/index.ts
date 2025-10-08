import { createRouter, createWebHistory } from 'vue-router'
import PlayerView from '@/views/PlayerView.vue'

const routes = [
  {
    path: '/',
    name: 'Player',
    component: PlayerView
  },
  {
    path: '/player',
    name: 'PlayerView',
    component: PlayerView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
