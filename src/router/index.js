import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutView.vue')
  },

  // Lab 10
  {
    path: '/WeatherCheck',
    name: 'GetWeather',
    component: () => import('../views/WeatherView.vue')
  },
  {
    path: '/CountBookAPI',
    name: 'CountBookAPI',
    component: () => import('../views/CountBookAPI.vue')
  },
  {
    path: '/GetAllBookAPI',
    name: 'GetAllBookAPI',
    component: () => import('../views/GetAllBookAPI.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
