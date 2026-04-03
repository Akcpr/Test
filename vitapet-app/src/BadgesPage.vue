<template>
  <AppLayout petMood="good" petName="Sprout" :petLevel="3" :streak="5">
    <div class="badges-page">

      <div class="page-header">
        <div>
          <h1 class="vp-h2">Badges</h1>
          <p class="vp-body">{{ earnedCount }} earned · {{ inProgressCount }} in progress · {{ lockedCount }} locked</p>
        </div>
        <div class="header-stats">
          <div class="vp-pill vp-pill-lime">{{ earnedCount }} / {{ badges.length }} badges</div>
        </div>
      </div>

      <!-- ── Progress overview ──────────────────────────── -->
      <div class="vp-card progress-overview">
        <div class="progress-title vp-h3" style="margin-bottom:8px">Overall badge progress</div>
        <div class="overview-bar-wrap">
          <div class="vp-progress-track" style="height:14px">
            <div class="vp-progress-fill" :style="{ width: (earnedCount / badges.length * 100) + '%' }"></div>
          </div>
          <span class="overview-pct">{{ Math.round(earnedCount / badges.length * 100) }}%</span>
        </div>
        <div class="overview-chips">
          <div class="ov-chip earned">{{ earnedCount }} earned</div>
          <div class="ov-chip progress">{{ inProgressCount }} in progress</div>
          <div class="ov-chip locked">{{ lockedCount }} locked</div>
        </div>
      </div>

      <!-- ── Earned badges ─────────────────────────────── -->
      <div class="section-label vp-label">Earned</div>
      <div class="badges-grid">
        <div class="badge-card earned" v-for="b in earnedBadges" :key="b.id">
          <div class="badge-icon-wrap earned">
            <span class="badge-icon">{{ b.icon }}</span>
            <div class="earned-check">✓</div>
          </div>
          <div class="badge-name">{{ b.name }}</div>
          <div class="badge-desc">{{ b.desc }}</div>
          <div class="badge-date">Earned {{ b.earnedDate }}</div>
        </div>
      </div>

      <!-- ── In progress ───────────────────────────────── -->
      <div class="section-label vp-label">In progress</div>
      <div class="badges-list">
        <div class="badge-row in-progress" v-for="b in inProgressBadges" :key="b.id">
          <div class="badge-icon-wrap neutral">
            <span class="badge-icon">{{ b.icon }}</span>
          </div>
          <div class="badge-row-info">
            <div class="badge-row-name">{{ b.name }}</div>
            <div class="badge-row-desc">{{ b.desc }}</div>
            <div class="prog-wrap">
              <div class="prog-track">
                <div class="prog-fill" :style="{ width: b.progress + '%' }"></div>
              </div>
              <span class="prog-txt">{{ b.progressText }}</span>
            </div>
          </div>
          <div class="badge-row-right">
            <div class="days-remaining">{{ b.daysLeft }} to go</div>
            <div class="vp-pill vp-pill-amber">{{ Math.round(b.progress) }}%</div>
          </div>
        </div>
      </div>

      <!-- ── Locked badges ─────────────────────────────── -->
      <div class="section-label vp-label">Locked</div>
      <div class="badges-grid locked-grid">
        <div class="badge-card locked" v-for="b in lockedBadges" :key="b.id">
          <div class="badge-icon-wrap locked">
            <span class="badge-icon locked-ico">{{ b.icon }}</span>
            <div class="lock-icon">🔒</div>
          </div>
          <div class="badge-name locked-name">{{ b.name }}</div>
          <div class="badge-desc">{{ b.desc }}</div>
          <div class="badge-unlock">Unlocks at {{ b.unlockCondition }}</div>
        </div>
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import AppLayout from './AppLayout.vue'

const badges = [
  // Earned
  { id: 1, icon: '🥚', name: 'First step',      desc: 'Completed your first check-in', status: 'earned', earnedDate: '21 Mar 2026' },
  { id: 2, icon: '🔥', name: '5-day streak',    desc: 'Checked in 5 days in a row', status: 'earned', earnedDate: '25 Mar 2026' },
  { id: 3, icon: '⭐', name: 'Level 3 reached', desc: 'Sprout reached Level 3', status: 'earned', earnedDate: '24 Mar 2026' },
  // In progress
  { id: 4, icon: '🏆', name: '7-day streak',    desc: 'Complete 7 consecutive check-ins', status: 'progress', progress: 71.4, progressText: '5 of 7 days', daysLeft: '2 days' },
  { id: 5, icon: '🚬', name: '30 days smoke-free', desc: 'Log 30 consecutive smoke-free days', status: 'progress', progress: 16.7, progressText: '5 of 30 days', daysLeft: '25 days' },
  { id: 6, icon: '💧', name: 'Hydration hero',  desc: 'Log 8+ glasses for 7 days running', status: 'progress', progress: 42.8, progressText: '3 of 7 days', daysLeft: '4 days' },
  // Locked
  { id: 7,  icon: '🌙', name: 'Sleep champion',  desc: 'Log 7+ hours for 14 days', status: 'locked', unlockCondition: 'Level 5' },
  { id: 8,  icon: '💪', name: 'Fitness month',   desc: 'Exercise logged 20 days in one month', status: 'locked', unlockCondition: '20 exercise days' },
  { id: 9,  icon: '🎯', name: 'Perfect week',    desc: 'Score 90%+ every day for a full week', status: 'locked', unlockCondition: '7 × 90%+ days' },
  { id: 10, icon: '🐉', name: 'Legendary pet',   desc: 'Reach Level 10 with Sprout', status: 'locked', unlockCondition: 'Level 10' },
]

const earnedBadges     = computed(() => badges.filter(b => b.status === 'earned'))
const inProgressBadges = computed(() => badges.filter(b => b.status === 'progress'))
const lockedBadges     = computed(() => badges.filter(b => b.status === 'locked'))
const earnedCount      = computed(() => earnedBadges.value.length)
const inProgressCount  = computed(() => inProgressBadges.value.length)
const lockedCount      = computed(() => lockedBadges.value.length)
</script>

<style scoped>
@import './vitapet-theme.css';

.badges-page { display: flex; flex-direction: column; gap: 24px; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.section-label { margin-top: 4px; }

/* ── Overview ────────────────────────────────────────── */
.progress-overview { padding: 24px; }
.overview-bar-wrap { display: flex; align-items: center; gap: 16px; }
.overview-pct { font-family: var(--font-display); font-size: 18px; font-weight: 900; color: var(--vp-text); flex-shrink: 0; }
.overview-chips { display: flex; gap: 10px; margin-top: 14px; }
.ov-chip { padding: 5px 14px; border-radius: 20px; font-family: var(--font-display); font-size: 12px; font-weight: 800; }
.ov-chip.earned   { background: var(--vp-lime-light); color: var(--vp-lime-text); }
.ov-chip.progress { background: var(--vp-warning-bg); color: var(--vp-warning); }
.ov-chip.locked   { background: var(--vp-surface); color: var(--vp-hint); border: 1.5px solid var(--vp-border); }

/* ── Earned badge grid ───────────────────────────────── */
.badges-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.locked-grid { opacity: 0.55; }

.badge-card {
  padding: 24px 18px; border-radius: var(--vp-radius-lg);
  border: 2px solid var(--vp-border); background: var(--vp-card);
  display: flex; flex-direction: column; align-items: center;
  text-align: center; gap: 8px;
  box-shadow: var(--vp-shadow-sm); transition: all 0.15s;
}
.badge-card:hover { transform: translateY(-3px); box-shadow: var(--vp-shadow-md); }
.badge-card.earned { border-color: rgba(192,241,53,0.5); }
.badge-card.locked { cursor: not-allowed; }

.badge-icon-wrap {
  position: relative;
  width: 64px; height: 64px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 4px;
}
.badge-icon-wrap.earned  { background: var(--vp-lime-light); border: 3px solid var(--vp-lime); }
.badge-icon-wrap.neutral { background: var(--vp-surface); border: 3px solid var(--vp-border); }
.badge-icon-wrap.locked  { background: var(--vp-surface); border: 3px dashed var(--vp-border); }

.badge-icon     { font-size: 30px; line-height: 1; }
.locked-ico     { filter: grayscale(1) opacity(0.5); }

.earned-check {
  position: absolute; bottom: -3px; right: -3px;
  width: 22px; height: 22px; border-radius: 50%;
  background: var(--vp-lime); border: 2px solid white;
  font-size: 11px; font-weight: 900; color: var(--vp-lime-text);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display);
}
.lock-icon {
  position: absolute; bottom: -3px; right: -3px;
  font-size: 14px;
}

.badge-name   { font-family: var(--font-display); font-size: 14px; font-weight: 900; color: var(--vp-text); }
.locked-name  { color: var(--vp-muted); }
.badge-desc   { font-size: 12px; color: var(--vp-muted); line-height: 1.5; }
.badge-date   { font-size: 11px; color: var(--vp-hint); }
.badge-unlock { font-size: 11px; color: var(--vp-hint); font-style: italic; }

/* ── In-progress rows ────────────────────────────────── */
.badges-list { display: flex; flex-direction: column; gap: 12px; }
.badge-row {
  display: flex; align-items: center; gap: 18px;
  padding: 18px 22px;
  background: var(--vp-card); border: 1.5px solid var(--vp-border);
  border-radius: var(--vp-radius-lg); box-shadow: var(--vp-shadow-sm);
  transition: all 0.12s;
}
.badge-row:hover { border-color: var(--vp-lime); transform: translateX(4px); }
.badge-row-info  { flex: 1; }
.badge-row-name  { font-family: var(--font-display); font-size: 15px; font-weight: 900; color: var(--vp-text); }
.badge-row-desc  { font-size: 13px; color: var(--vp-muted); margin: 3px 0 8px; }

.prog-wrap  { display: flex; align-items: center; gap: 12px; }
.prog-track { flex: 1; height: 8px; background: var(--vp-surface); border-radius: 4px; border: 1.5px solid var(--vp-border); overflow: hidden; max-width: 280px; }
.prog-fill  { height: 100%; background: var(--vp-lime); border-radius: 4px; transition: width 0.4s; }
.prog-txt   { font-family: var(--font-display); font-size: 12px; font-weight: 800; color: var(--vp-muted); white-space: nowrap; }

.badge-row-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; }
.days-remaining  { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-muted); }
</style>
