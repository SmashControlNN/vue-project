import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayput.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/pages/HomeView.vue')
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/pages/AboutView.vue')
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('@/pages/UsersView.vue')
      },
      {
        path: 'courses',
        name: 'Courses',
        component: () => import('@/pages/CoursesView.vue')
      }
    ]
  },
  // Add a catch-all route for 404 pages
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    // Always scroll to top when navigating to a new route
    return { top: 0 }
  }
})

export default router
