// router/index.js
// Vue Router 4 config — install: npm install vue-router@4

import { createRouter, createWebHistory } from 'vue-router'

import SignUpPage          from '../SignUpPage.vue'
import OnboardingPage      from '../OnboardingPage.vue'
import PetNamingPage       from '../PetNamingPage.vue'
import HomePage            from '../HomePage.vue'
import CheckInPage         from '../CheckInPage.vue'
import CheckInResultPage   from '../CheckInResultPage.vue'
import ChatPage            from '../ChatPage.vue'
import WeeklySummaryPage   from '../WeeklySummaryPage.vue'
import BadgesPage          from '../BadgesPage.vue'
import ProfilePage         from '../ProfilePage.vue'

const routes = [
  // ── Auth / Onboarding (no sidebar) ──────────────────
  { path: '/',                 redirect: '/login' },
  { path: '/login',            component: SignUpPage,        meta: { auth: false } },
  { path: '/signup',           component: SignUpPage,        meta: { auth: false } },
  { path: '/onboarding',       component: OnboardingPage,   meta: { auth: true  } },
  { path: '/onboarding/name',  component: PetNamingPage,    meta: { auth: true  } },

  // ── App (uses AppLayout sidebar) ────────────────────
  { path: '/home',             component: HomePage,          meta: { auth: true  } },
  { path: '/checkin',          component: CheckInPage,       meta: { auth: true  } },
  { path: '/checkin/result',   component: CheckInResultPage, meta: { auth: true  } },
  { path: '/chat',             component: ChatPage,          meta: { auth: true  } },
  { path: '/weekly',           component: WeeklySummaryPage, meta: { auth: true  } },
  { path: '/badges',           component: BadgesPage,        meta: { auth: true  } },
  { path: '/profile',          component: ProfilePage,       meta: { auth: true  } },

  { path: '/:pathMatch(.*)*',  redirect: '/home' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// Auth guard — replace with your actual auth check
router.beforeEach((to) => {
  const isAuthenticated = !!localStorage.getItem('vp_token')
  if (to.meta.auth && !isAuthenticated) return '/login'
  if (!to.meta.auth && isAuthenticated && to.path === '/login') return '/home'
})

export default router
