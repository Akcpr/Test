<template>
  <div class="app-shell">

    <!-- ── Sidebar ─────────────────────────────────────── -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <span class="logo-egg">🥚</span>
        <span class="logo-text">VitaPet</span>
      </div>

      <nav class="sidebar-nav">
        <router-link to="/home"    class="nav-item" active-class="active"><span class="nav-ico">🏠</span>Home</router-link>
        <router-link to="/checkin" class="nav-item" active-class="active"><span class="nav-ico">✅</span>Daily check-in</router-link>
        <router-link to="/chat"    class="nav-item" active-class="active"><span class="nav-ico">💬</span>Chat with Sprout</router-link>
        <router-link to="/weekly"  class="nav-item" active-class="active"><span class="nav-ico">📊</span>Weekly summary</router-link>
        <router-link to="/badges"  class="nav-item" active-class="active"><span class="nav-ico">🏅</span>Badges</router-link>
        <router-link to="/profile" class="nav-item" active-class="active"><span class="nav-ico">👤</span>Profile</router-link>
      </nav>

      <!-- Pet mini-card -->
      <div class="sidebar-pet" :class="petMood">
        <div class="sidebar-pet-emoji">{{ petEmoji }}</div>
        <div>
          <div class="sidebar-pet-name">{{ petName }} · Lv.{{ petLevel }}</div>
          <div class="sidebar-pet-status">{{ petStatusText }}</div>
        </div>
      </div>

      <div class="sidebar-streak">
        <span class="streak-flame">🔥</span>
        <div>
          <div class="streak-val">{{ streak }} days</div>
          <div class="streak-lbl">Current streak</div>
        </div>
      </div>
    </aside>

    <!-- ── Main content ───────────────────────────────── -->
    <main class="main-content">
      <slot />
    </main>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  petName:  { type: String, default: 'Sprout' },
  petLevel: { type: Number, default: 3 },
  petMood:  { type: String, default: 'good' }, // thriving | good | neutral | healing | sick
  streak:   { type: Number, default: 5 },
})

const petEmoji = computed(() => ({
  thriving: '😸',
  good:     '🐱',
  neutral:  '😺',
  healing:  '🙀',
  sick:     '😿',
}[props.petMood] ?? '🐱'))

const petStatusText = computed(() => ({
  thriving: 'Thriving today!',
  good:     'Doing well',
  neutral:  'Feeling okay',
  healing:  'Needs some rest',
  sick:     'Not feeling great',
}[props.petMood] ?? 'Doing well'))
</script>

<style scoped>
@import './vitapet-theme.css';

.app-shell {
  display: flex;
  min-height: 100vh;
  background: var(--vp-bg);
}

/* ── Sidebar ─────────────────────────────────────────── */
.sidebar {
  width: var(--vp-sidebar-w);
  min-height: 100vh;
  background: var(--vp-sidebar);
  border-right: 1.5px solid var(--vp-border);
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  position: sticky;
  top: 0;
  overflow-y: auto;
  flex-shrink: 0;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px;
  margin-bottom: 32px;
}
.logo-egg   { font-size: 28px; }
.logo-text  { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-text); }

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: var(--vp-radius-md);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-muted);
  text-decoration: none;
  transition: all 0.15s;
}
.nav-item:hover {
  background: var(--vp-lime-light);
  color: var(--vp-lime-text);
}
.nav-item.active {
  background: var(--vp-lime);
  color: var(--vp-lime-text);
}
.nav-ico { font-size: 18px; width: 24px; text-align: center; }

/* ── Sidebar pet card ───────────────────────────────── */
.sidebar-pet {
  margin: 24px 0 12px;
  padding: 14px;
  border-radius: var(--vp-radius-lg);
  display: flex;
  align-items: center;
  gap: 12px;
  border: 2px solid var(--vp-border);
  transition: all 0.4s;
}
.sidebar-pet.thriving { background: var(--vp-thriving-bg); border-color: var(--vp-thriving-ring); }
.sidebar-pet.good     { background: var(--vp-good-bg);     border-color: var(--vp-good-ring); }
.sidebar-pet.neutral  { background: var(--vp-neutral-bg);  border-color: var(--vp-neutral-ring); }
.sidebar-pet.healing  { background: var(--vp-healing-bg);  border-color: var(--vp-healing-ring); }
.sidebar-pet.sick     { background: var(--vp-sick-bg);     border-color: var(--vp-sick-ring); }

.sidebar-pet-emoji    { font-size: 34px; line-height: 1; }
.sidebar-pet-name     { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-text); }
.sidebar-pet-status   { font-size: 12px; color: var(--vp-muted); margin-top: 2px; }

.sidebar-streak {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: var(--vp-radius-md);
  background: var(--vp-bg);
  border: 1.5px solid var(--vp-border);
}
.streak-flame { font-size: 22px; }
.streak-val   { font-family: var(--font-display); font-size: 16px; font-weight: 900; color: var(--vp-text); }
.streak-lbl   { font-size: 11px; color: var(--vp-hint); margin-top: 1px; }

/* ── Main ────────────────────────────────────────────── */
.main-content {
  flex: 1;
  min-height: 100vh;
  overflow-y: auto;
  padding: 40px 48px;
  max-width: calc(100vw - var(--vp-sidebar-w));
}
</style>
