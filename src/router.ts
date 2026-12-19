import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    description?: string
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      title: 'Miti - Nepali calendar for iOS',
      description: 'Miti is a Nepali calendar for iOS: Bikram Sambat dates, tithis, festivals, and BS/AD conversion, offline.',
    },
  },
  {
    path: '/support',
    name: 'support',
    component: () => import('./pages/SupportPage.vue'),
    meta: {
      title: 'Support - Miti',
      description: 'Get help with Miti: calendar sync, widgets, account and settings sync, deleting your account, and how to reach a human.',
    },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('./pages/PrivacyPage.vue'),
    meta: {
      title: 'Privacy Notice - Miti',
      description: 'Privacy notice for Miti: the calendar stays on your iPhone unless you sign in, with no ads and no sale of personal information.',
    },
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('./pages/TermsPage.vue'),
    meta: {
      title: 'Terms of Use - Miti',
      description: 'Terms of Use for Miti, the Nepali calendar app for iOS.',
    },
  },
  // Unknown paths fall back to the landing page.
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduce ? 'auto' as const : 'smooth' as const
    if (savedPosition)
      return { ...savedPosition, behavior }
    if (to.hash)
      return { el: to.hash, top: 84, behavior }
    return { top: 0, behavior }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title ?? 'Miti'
  if (to.meta.description) {
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', to.meta.description)
  }
})
