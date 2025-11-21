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
      },
      {
        path: 'courses/:courseId',
        name: 'CourseDetail',
        component: () => import('@/pages/CourseDetailView.vue')
      },
      {
        path: 'courses/:courseId/lessons/:lessonId',
        name: 'LessonDetail',
        component: () => import('@/pages/LessonDetailView.vue')
      },
      {
        path: 'sign-in',
        name: 'SignIn',
        component: () => import('@/pages/SignInView.vue')
      },
      {
        path: 'course-editor',
        name: 'CourseEditor',
        component: () => import('@/pages/CourseEditor.vue')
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
