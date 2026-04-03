# VitaPet — Vue 3 Design System

Desktop-first, light-mode Vue 3 application prototype.  
Framework: **Vue 3 + Composition API (`<script setup>`) + Vue Router 4**

---

## File structure

```
vitapet/
├── vitapet-theme.css          ← Design tokens, shared utilities, button/card/input styles
├── AppLayout.vue              ← Shared sidebar layout (wrap all authenticated pages)
├── router.js                  ← Vue Router 4 route config
│
├── SignUpPage.vue             ← Auth: sign up + log in (split layout, no sidebar)
├── OnboardingPage.vue         ← Habit selection + consent (2-step, no sidebar)
├── PetNamingPage.vue          ← Name your pet with hatching animation (no sidebar)
│
├── HomePage.vue               ← Main dashboard: pet stage, CTA, week chart
├── CheckInPage.vue            ← 5-question flow with live pet mood reaction
├── CheckInResultPage.vue      ← Score breakdown, XP award, streak nudge
├── ChatPage.vue               ← AI chat with message limit + crisis detection
├── WeeklySummaryPage.vue      ← Bar chart, averages, pet mood timeline
├── BadgesPage.vue             ← Earned / in-progress / locked badges
└── ProfilePage.vue            ← Stats, XP history, settings, streak history
```

---

## Setup

```bash
npm create vite@latest vitapet -- --template vue
cd vitapet
npm install vue-router@4
# Copy all .vue and .css files into src/
# Copy router.js into src/router/index.js
```

In `src/main.js`:
```js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './vitapet-theme.css'

createApp(App).use(router).mount('#app')
```

`src/App.vue`:
```vue
<template>
  <router-view />
</template>
```

---

## Design tokens (vitapet-theme.css)

| Token | Value | Usage |
|---|---|---|
| `--vp-lime` | `#C0F135` | Primary CTA, active states, XP fills |
| `--vp-lime-light` | `#EEFCB8` | Hover backgrounds, selected states |
| `--vp-lime-text` | `#253D00` | Text on lime backgrounds |
| `--vp-bg` | `#F4F2EC` | Page background |
| `--vp-card` | `#FFFFFF` | Card surfaces |
| `--vp-border` | `#E4E0D4` | Borders |
| `--font-display` | Nunito 900 | Headings, labels, numbers |
| `--font-body` | Nunito Sans | Body copy |

---

## Pet mood system

Pet mood is driven by the **daily check-in score average**.

| Score | Mood | Pet emoji | Visual |
|---|---|---|---|
| ≥ 80% | `thriving` | 😸 | Green stage background |
| 60–79% | `good` | 🐱 | Light green stage |
| 40–59% | `neutral` | 😺 | Cream stage |
| 20–39% | `healing` | 🙀 | Amber stage |
| < 20% | `sick` | 😿 | Red-tinted stage |

The `petMood` prop on `<AppLayout>` and all pet stage components drives the CSS class that controls background colour, border colour, and emoji.

---

## State management (recommended: Pinia)

```bash
npm install pinia
```

Suggested stores:
- `usePetStore()` — petName, petLevel, petMood, energyPct, xp
- `useCheckInStore()` — daily answers, latestResult, weekData
- `useAuthStore()` — user profile, token
- `useBadgeStore()` — earned/in-progress badges
- `useStreakStore()` — currentStreak, longestStreak, shieldAvailable
