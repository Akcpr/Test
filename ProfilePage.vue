<template>
  <AppLayout petMood="good" petName="Sprout" :petLevel="3" :streak="5">
    <div class="profile-page">

      <!-- ── Profile hero ──────────────────────────────── -->
      <div class="profile-hero vp-card">
        <div class="hero-avatar">
          <span class="avatar-emoji">{{ userInitials }}</span>
        </div>
        <div class="hero-info">
          <div class="hero-name">{{ userName }}</div>
          <div class="hero-joined">Member since March 2026</div>
          <div class="hero-pills">
            <div class="vp-pill vp-pill-lime">🚬 Tracking: Smoking</div>
            <div class="vp-pill vp-pill-gray">🐱 Sprout · Lv.3</div>
          </div>
        </div>
        <button class="vp-btn vp-btn-ghost vp-btn-sm edit-btn">Edit profile</button>
      </div>

      <!-- ── Stats row ─────────────────────────────────── -->
      <div class="stats-row">
        <div class="stat-card vp-card" v-for="s in profileStats" :key="s.label">
          <div class="stat-icon">{{ s.icon }}</div>
          <div class="stat-val">{{ s.value }}</div>
          <div class="stat-lbl">{{ s.label }}</div>
        </div>
      </div>

      <!-- ── 2-col layout ───────────────────────────────── -->
      <div class="profile-grid">

        <!-- Left: XP history + badges -->
        <div class="left-col">
          <div class="vp-card">
            <div class="section-head">
              <span class="vp-label">XP history</span>
              <span class="vp-pill vp-pill-lime">Total: 120 XP</span>
            </div>
            <div class="level-progress">
              <div class="level-row">
                <span class="level-badge">Lv.3</span>
                <div class="vp-progress-track" style="flex:1">
                  <div class="vp-progress-fill" style="width:60%"></div>
                </div>
                <span class="level-badge">Lv.4</span>
              </div>
              <p class="vp-small" style="margin-top:6px">120 / 200 XP — 80 XP until Level 4</p>
            </div>
            <div class="vp-divider"></div>
            <div class="xp-list">
              <div class="xp-item" v-for="x in xpHistory" :key="x.date + x.action">
                <div class="xp-date">{{ x.date }}</div>
                <div class="xp-action">{{ x.action }}</div>
                <div class="xp-points">+{{ x.xp }} XP</div>
              </div>
            </div>
          </div>

          <div class="vp-card badges-summary">
            <div class="section-head">
              <span class="vp-label">Earned badges</span>
              <button class="vp-btn vp-btn-ghost vp-btn-sm" @click="$router.push('/badges')">View all →</button>
            </div>
            <div class="earned-badges-row">
              <div class="earned-badge-chip" v-for="b in earnedBadges" :key="b.name">
                <span class="eb-ico">{{ b.icon }}</span>
                <span class="eb-name">{{ b.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Settings -->
        <div class="right-col">
          <div class="vp-card settings-card">
            <div class="vp-label" style="margin-bottom:20px">Notifications</div>

            <div class="setting-row">
              <div>
                <div class="setting-name">Push notifications</div>
                <div class="setting-desc">Daily check-in reminders</div>
              </div>
              <div class="toggle" :class="{ on: settings.notifications }" @click="settings.notifications = !settings.notifications">
                <div class="toggle-thumb"></div>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div class="setting-name">Reminder time</div>
                <div class="setting-desc">When to send the daily reminder</div>
              </div>
              <select class="time-select" v-model="settings.reminderTime">
                <option value="18:00">6:00 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="21:00">9:00 PM</option>
              </select>
            </div>

            <div class="vp-divider"></div>
            <div class="vp-label" style="margin-bottom:20px">Privacy & data</div>

            <div class="setting-row">
              <div>
                <div class="setting-name">Health data sharing</div>
                <div class="setting-desc">Used only to personalise your experience</div>
              </div>
              <div class="toggle on" style="pointer-events:none;opacity:0.7">
                <div class="toggle-thumb"></div>
              </div>
            </div>

            <div class="setting-action" @click="showExport = true">
              <span>📤 Export my health data</span>
              <span class="action-arrow">→</span>
            </div>
            <div class="setting-action danger" @click="showDeleteConfirm = true">
              <span>🗑️ Delete account & data</span>
              <span class="action-arrow">→</span>
            </div>
          </div>

          <div class="vp-card">
            <div class="vp-label" style="margin-bottom:16px">Streak history</div>
            <div class="streak-history-row" v-for="s in streakHistory" :key="s.label">
              <span class="sh-label">{{ s.label }}</span>
              <div class="sh-bar-wrap">
                <div class="sh-track">
                  <div class="sh-fill" :style="{ width: (s.days / longestStreak * 100) + '%' }"></div>
                </div>
              </div>
              <span class="sh-days">{{ s.days }} days</span>
            </div>
          </div>

          <button class="vp-btn vp-btn-ghost vp-btn-full logout-btn" @click="handleLogout">
            Log out of VitaPet
          </button>
        </div>
      </div>

      <div class="vp-disclaimer" style="text-align:center;max-width:600px;margin:0 auto">
        VitaPet is for motivation only and is not a substitute for medical advice.
        Please speak to a doctor or health professional for support.
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from './vitapet-app/src/AppLayout.vue'

const router = useRouter()
const userName    = ref('Alex Johnson')
const userInitials = ref('AJ')
const showExport  = ref(false)
const showDeleteConfirm = ref(false)

const settings = ref({
  notifications: true,
  reminderTime: '20:00',
})

const profileStats = [
  { icon: '🔥', value: '5',  label: 'Current streak' },
  { icon: '🏆', value: '14', label: 'Longest streak' },
  { icon: '⭐', value: '120', label: 'Total XP' },
  { icon: '✅', value: '18', label: 'Check-ins' },
  { icon: '🏅', value: '3',  label: 'Badges earned' },
  { icon: '📅', value: '35', label: 'Days as member' },
]

const xpHistory = [
  { date: 'Today',     action: 'Daily check-in',    xp: 30 },
  { date: 'Yesterday', action: 'Daily check-in',    xp: 30 },
  { date: '24 Mar',    action: '5-day streak badge', xp: 50 },
  { date: '23 Mar',    action: 'Daily check-in',    xp: 30 },
  { date: '22 Mar',    action: 'Daily check-in',    xp: 30 },
  { date: '21 Mar',    action: 'First check-in badge', xp: 50 },
]

const earnedBadges = [
  { icon: '🥚', name: 'First step' },
  { icon: '🔥', name: '5-day streak' },
  { icon: '⭐', name: 'Level 3' },
]

const longestStreak = 14
const streakHistory = [
  { label: 'This month', days: 5  },
  { label: 'Last month',  days: 14 },
  { label: 'Feb 2026',    days: 7  },
  { label: 'Jan 2026',    days: 3  },
]

function handleLogout() {
  // useAuth().logout() → router.push('/login')
  router.push('/login')
}
</script>

<style scoped>
@import './vitapet-theme.css';

.profile-page { display: flex; flex-direction: column; gap: 24px; }

/* ── Hero ────────────────────────────────────────────── */
.profile-hero {
  display: flex; align-items: center; gap: 24px; padding: 28px 32px;
}
.hero-avatar {
  width: 72px; height: 72px; border-radius: 50%;
  background: var(--vp-lime); border: 3px solid var(--vp-lime-hover);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 24px; font-weight: 900;
  color: var(--vp-lime-text); flex-shrink: 0;
}
.hero-name   { font-family: var(--font-display); font-size: 24px; font-weight: 900; color: var(--vp-text); }
.hero-joined { font-size: 14px; color: var(--vp-muted); margin: 4px 0 10px; }
.hero-pills  { display: flex; gap: 8px; flex-wrap: wrap; }
.edit-btn    { margin-left: auto; flex-shrink: 0; }

/* ── Stats row ───────────────────────────────────────── */
.stats-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; }
.stat-card {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  padding: 18px 12px; text-align: center;
}
.stat-icon { font-size: 24px; }
.stat-val  { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-text); }
.stat-lbl  { font-size: 11px; color: var(--vp-hint); }

/* ── Profile grid ────────────────────────────────────── */
.profile-grid { display: grid; grid-template-columns: 1fr 360px; gap: 20px; align-items: start; }
.left-col, .right-col { display: flex; flex-direction: column; gap: 16px; }

/* Sections */
.section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.level-progress { margin-bottom: 8px; }
.level-row { display: flex; align-items: center; gap: 10px; }
.level-badge {
  font-family: var(--font-display); font-size: 12px; font-weight: 800;
  padding: 3px 9px; border-radius: 6px;
  background: var(--vp-lime-light); color: var(--vp-lime-text);
  flex-shrink: 0;
}

/* XP list */
.xp-list { display: flex; flex-direction: column; }
.xp-item { display: grid; grid-template-columns: 100px 1fr 70px; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--vp-border); gap: 12px; }
.xp-item:last-child { border-bottom: none; }
.xp-date   { font-size: 13px; color: var(--vp-hint); }
.xp-action { font-size: 13px; color: var(--vp-muted); font-weight: 600; }
.xp-points { font-family: var(--font-display); font-size: 13px; font-weight: 900; color: var(--vp-success); text-align: right; }

/* Badges summary */
.badges-summary { padding: 20px; }
.earned-badges-row { display: flex; flex-wrap: wrap; gap: 8px; }
.earned-badge-chip { display: flex; align-items: center; gap: 7px; padding: 7px 14px; border-radius: 20px; background: var(--vp-lime-light); border: 1.5px solid rgba(192,241,53,0.5); }
.eb-ico  { font-size: 16px; }
.eb-name { font-family: var(--font-display); font-size: 12px; font-weight: 800; color: var(--vp-lime-text); }

/* Settings */
.settings-card { padding: 24px; }
.setting-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--vp-border); }
.setting-row:last-of-type { border-bottom: none; }
.setting-name { font-family: var(--font-display); font-size: 14px; font-weight: 800; color: var(--vp-text); }
.setting-desc { font-size: 12px; color: var(--vp-muted); margin-top: 3px; }

.toggle {
  width: 44px; height: 24px; border-radius: 12px;
  background: var(--vp-border); position: relative; cursor: pointer;
  transition: background 0.2s;
}
.toggle.on { background: var(--vp-lime); }
.toggle-thumb {
  width: 18px; height: 18px; border-radius: 50%; background: white;
  position: absolute; top: 3px; left: 3px; transition: left 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.15);
}
.toggle.on .toggle-thumb { left: 23px; }

.time-select {
  padding: 8px 12px; border: 1.5px solid var(--vp-border);
  border-radius: var(--vp-radius-sm); font-family: var(--font-display);
  font-size: 13px; font-weight: 800; color: var(--vp-text);
  background: var(--vp-surface); outline: none; cursor: pointer;
}

.setting-action {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 0; cursor: pointer; font-size: 14px; font-weight: 600; color: var(--vp-muted);
  border-bottom: 1px solid var(--vp-border); transition: color 0.15s;
}
.setting-action:hover { color: var(--vp-text); }
.setting-action.danger { color: var(--vp-danger); border-bottom: none; }
.action-arrow { font-family: var(--font-display); font-weight: 800; }

/* Streak history */
.streak-history-row { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--vp-border); }
.streak-history-row:last-child { border-bottom: none; }
.sh-label { font-size: 13px; color: var(--vp-muted); width: 90px; flex-shrink: 0; }
.sh-bar-wrap { flex: 1; }
.sh-track { height: 7px; background: var(--vp-surface); border-radius: 4px; border: 1px solid var(--vp-border); overflow: hidden; }
.sh-fill  { height: 100%; background: var(--vp-lime); border-radius: 4px; }
.sh-days  { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-text); width: 55px; text-align: right; }

.logout-btn { margin-top: 4px; color: var(--vp-danger) !important; border-color: rgba(217,64,64,0.3) !important; }
.logout-btn:hover { background: var(--vp-danger-bg) !important; }
</style>
