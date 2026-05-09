import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: () => import('../views/landing.vue')
  },
  {
    path: '/posts',
    name: 'posts',
    component: () => import('../views/post.vue')
  }
]
  
    const router = createRouter({
    history: createWebHistory(),
    routes
    })

export default router