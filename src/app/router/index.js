import { createRouter, createWebHistory } from 'vue-router'
import main from '../../pages/main.vue'
import LoginPage from '../../pages/LoginPage.vue'
import SignupPage from '../../pages/SignupPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: main
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignupPage
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
