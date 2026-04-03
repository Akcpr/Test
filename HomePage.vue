<template>
  <AppLayout :petMood="petMood" :petName="petName" :petLevel="petLevel" :streak="streak">
    <div class="home-page">

      <!-- ── Top bar ───────────────────────────────────── -->
      <div class="top-bar">
        <div>
          <h1 class="vp-h2">Good morning, Alex 👋</h1>
          <p class="vp-body">Thursday, 26 March 2026</p>
        </div>
        <div class="top-actions">
          <div class="vp-pill vp-pill-amber">🔥 {{ streak }}-day streak</div>
          <button class="vp-btn vp-btn-primary" @click="$router.push('/checkin')">
            Daily check-in →
          </button>
        </div>
      </div>

      <!-- ── Main grid ─────────────────────────────────── -->
      <div class="home-grid">

        <!-- Pet stage: large card -->
        <div class="pet-card vp-card" :class="petMood">
          <div class="pet-card-header">
            <div>
              <div class="vp-label">Your companion</div>
              <div class="pet-card-name">{{ petName }} · Level {{ petLevel }}</div>
            </div>
            <div class="vp-pill" :class="moodPillClass">{{ moodLabel }}</div>
          </div>

          <div class="pet-stage-area" :class="petMood">
            <div class="stage-orb stage-orb-1"></div>
            <div class="stage-orb stage-orb-2"></div>
            <div class="pet-main" @click="tapPet">{{ petEmoji }}</div>
            <div class="speech-bubble">{{ currentBubble }}</div>
          </div>

          <div class="pet-stats">
            <div class="stat-row">
              <span class="vp-label">Energy</span>
              <span class="stat-val">{{ energyPct }}%</span>
            </div>
            <div class="vp-progress-track">
              <div class="vp-progress-fill" :class="energyFillClass" :style="{ width: energyPct + '%' }"></div>
            </div>
            <div class="stat-row" style="margin-top: 12px;">
              <span class="vp-label">XP — Level {{ petLevel }}</span>
              <span class="stat-val">{{ xp }} / {{ xpNext }}</span>
            </div>
            <div class="vp-progress-track">
              <div class="vp-progress-fill" :style="{ width: (xp / xpNext * 100) + '%' }"></div>
            </div>
          </div>

          <div class="vp-disclaimer" style="margin-top:16px">
            VitaPet is for motivation only — not medical advice. Please speak to a doctor for health support.
          </div>
        </div>

        <!-- Right column -->
        <div class="home-right-col">

          <!-- Check-in CTA -->
          <div class="checkin-cta" @click="$router.push('/checkin')">
            <div>
              <div class="cta-eyebrow">Today's check-in</div>
              <div class="cta-title">How are you doing today?</div>
              <div class="cta-sub">5 questions · under 60 seconds · earn 30 XP</div>
            </div>
            <div class="cta-arrow">→</div>
          </div>

          <!-- This week mini-chart -->
          <div class="vp-card week-card">
            <div class="card-head">
              <span class="vp-label">This week</span>
              <span class="vp-pill vp-pill-lime">4 of 7 days</span>
            </div>
            <div class="week-bars">
              <div class="wday" v-for="d in weekDays" :key="d.label">
                <div class="wbar-wrap">
                  <div class="wbar" :class="{ best: d.best, missed: !d.score }" :style="{ height: d.score ? (d.score * 0.8) + 'px' : '4px' }"></div>
                </div>
                <span class="wday-lbl" :class="{ best: d.best }">{{ d.label }}</span>
              </div>
            </div>
          </div>

          <!-- Stat chips -->
          <div class="stat-chips">
            <div class="stat-chip" v-for="s in statChips" :key="s.label">
              <span class="chip-ico">{{ s.icon }}</span>
              <div>
                <div class="chip-val">{{ s.value }}</div>
                <div class="chip-lbl">{{ s.label }}</div>
              </div>
            </div>
          </div>

          <!-- Quick links -->
          <div class="quick-links">
            <div class="quick-link" @click="$router.push('/chat')">
              <span class="ql-ico">💬</span>
              <div>
                <div class="ql-title">Chat with {{ petName }}</div>
                <div class="ql-sub">14 messages remaining today</div>
              </div>
              <span class="ql-arrow">→</span>
            </div>
            <div class="quick-link" @click="$router.push('/weekly')">
              <span class="ql-ico">📊</span>
              <div>
                <div class="ql-title">Weekly summary</div>
                <div class="ql-sub">New report ready — Mon 17 Mar</div>
              </div>
              <span class="ql-arrow new-badge">New</span>
            </div>
            <div class="quick-link" @click="$router.push('/badges')">
              <span class="ql-ico">🏅</span>
              <div>
                <div class="ql-title">Badges</div>
                <div class="ql-sub">3 earned · 2 more in reach</div>
              </div>
              <span class="ql-arrow">→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppLayout from './AppLayout.vue'

// In production: pull from usePetStore() and useCheckInStore()
const petName  = ref('Sprout')
const petLevel = ref(3)
const petMood  = ref('thriving') // thriving | good | neutral | healing | sick
const streak   = ref(5)
const energyPct = ref(78)
const xp       = ref(120)
const xpNext   = ref(200)

const petEmoji = computed(() => ({
  thriving: '😸', good: '🐱', neutral: '😺', healing: '🙀', sick: '😿'
}[petMood.value]))

const moodLabel = computed(() => ({
  thriving: '✦ Thriving', good: 'Doing well', neutral: 'Feeling okay',
  healing:  'Needs rest',  sick: 'Feeling sick',
}[petMood.value]))

const moodPillClass = computed(() => ({
  thriving: 'vp-pill-lime', good: 'vp-pill-green', neutral: 'vp-pill-gray',
  healing: 'vp-pill-amber', sick: 'vp-pill-red',
}[petMood.value]))

const energyFillClass = computed(() => {
  if (energyPct.value >= 60) return ''
  if (energyPct.value >= 30) return 'amber'
  return 'red'
})

const bubbles = [
  'You\'re doing amazing today! ⭐',
  'I believe in you — keep going! 💪',
  'Every day counts. I\'m so proud!',
  'Together we\'ve got this 🌟',
  'One day at a time, legend 🐾',
  'You make me so proud! ✨',
  'Stay strong — you\'re incredible!',
]
let bubbleIdx = 0
const currentBubble = ref(bubbles[0])
function tapPet() {
  bubbleIdx = (bubbleIdx + 1) % bubbles.length
  currentBubble.value = bubbles[bubbleIdx]
}

const weekDays = [
  { label: 'M', score: 70, best: false },
  { label: 'T', score: 90, best: true  },
  { label: 'W', score: 50, best: false },
  { label: 'T', score: 80, best: false },
  { label: 'F', score: 0,  best: false },
  { label: 'S', score: 0,  best: false },
  { label: 'S', score: 0,  best: false },
]

const statChips = [
  { icon: '🔥', value: '5',  label: 'Day streak'  },
  { icon: '🏆', value: '14', label: 'Best streak'  },
  { icon: '⭐', value: '120', label: 'Total XP'   },
  { icon: '🏅', value: '3',  label: 'Badges'      },
]
</script>

<style scoped>
@import './vitapet-theme.css';

.home-page { display: flex; flex-direction: column; gap: 28px; }

/* ── Top bar ─────────────────────────────────────────── */
.top-bar {
  display: flex; align-items: center; justify-content: space-between;
}
.top-actions { display: flex; align-items: center; gap: 12px; }

/* ── Grid ────────────────────────────────────────────── */
.home-grid {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 24px;
  align-items: start;
}

/* ── Pet card ────────────────────────────────────────── */
.pet-card { display: flex; flex-direction: column; gap: 0; overflow: hidden; }
.pet-card.thriving { border-color: var(--vp-thriving-ring); }
.pet-card.healing  { border-color: var(--vp-healing-ring); }
.pet-card.sick     { border-color: var(--vp-sick-ring); }

.pet-card-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px 16px;
}
.pet-card-name { font-family: var(--font-display); font-size: 17px; font-weight: 900; color: var(--vp-text); margin-top: 4px; }

.pet-stage-area {
  margin: 0 -0px;
  padding: 32px 24px;
  display: flex; flex-direction: column; align-items: center;
  position: relative; overflow: hidden;
  transition: background 0.5s, border-color 0.5s;
  border-top: 1.5px solid var(--vp-border);
  border-bottom: 1.5px solid var(--vp-border);
}
.pet-stage-area.thriving { background: var(--vp-thriving-bg); }
.pet-stage-area.good     { background: var(--vp-good-bg); }
.pet-stage-area.neutral  { background: var(--vp-neutral-bg); }
.pet-stage-area.healing  { background: var(--vp-healing-bg); }
.pet-stage-area.sick     { background: var(--vp-sick-bg); }

.stage-orb {
  position: absolute; border-radius: 50%; opacity: 0.25;
  pointer-events: none;
}
.stage-orb-1 { width: 180px; height: 180px; background: var(--vp-lime); top: -60px; right: -40px; }
.stage-orb-2 { width: 100px; height: 100px; background: var(--vp-lime); bottom: -30px; left: -20px; }

.pet-main {
  font-size: 96px; line-height: 1; cursor: pointer;
  filter: drop-shadow(0 8px 20px rgba(0,0,0,0.1));
  transition: transform 0.15s; user-select: none;
  animation: pet-float 3s ease-in-out infinite;
}
.pet-main:hover  { transform: scale(1.05); }
.pet-main:active { transform: scale(1.12) rotate(5deg); }
@keyframes pet-float {
  0%,100% { transform: translateY(0); }
  50%      { transform: translateY(-8px); }
}

.speech-bubble {
  margin-top: 16px;
  padding: 12px 18px;
  background: rgba(255,255,255,0.75);
  border: 1.5px solid rgba(255,255,255,0.8);
  border-radius: 16px;
  font-family: var(--font-display);
  font-size: 13px; font-weight: 700;
  color: var(--vp-text);
  text-align: center; max-width: 280px;
  backdrop-filter: blur(4px);
  position: relative; z-index: 1;
}

.pet-stats { padding: 20px 24px; }
.stat-row  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 7px; }
.stat-val  { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-text); }

/* ── Right column ────────────────────────────────────── */
.home-right-col { display: flex; flex-direction: column; gap: 18px; }

.checkin-cta {
  background: var(--vp-lime);
  border-radius: var(--vp-radius-xl);
  padding: 26px 28px;
  display: flex; align-items: center; justify-content: space-between;
  cursor: pointer; transition: all 0.15s;
  box-shadow: 0 4px 20px rgba(192,241,53,0.35);
}
.checkin-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(192,241,53,0.45); }
.cta-eyebrow { font-family: var(--font-display); font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(37,61,0,0.65); margin-bottom: 4px; }
.cta-title { font-family: var(--font-display); font-size: 20px; font-weight: 900; color: var(--vp-lime-text); margin-bottom: 4px; }
.cta-sub   { font-size: 13px; color: rgba(37,61,0,0.65); font-weight: 600; }
.cta-arrow { font-size: 40px; color: var(--vp-lime-text); opacity: 0.6; }

/* ── Week chart ──────────────────────────────────────── */
.week-card { padding: 20px 24px; }
.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.week-bars { display: flex; gap: 8px; align-items: flex-end; height: 90px; }
.wday  { display: flex; flex-direction: column; align-items: center; gap: 5px; flex: 1; }
.wbar-wrap { height: 82px; display: flex; align-items: flex-end; width: 100%; justify-content: center; }
.wbar  { width: 100%; border-radius: 5px 5px 0 0; background: var(--vp-lime-light); border: 1.5px solid rgba(192,241,53,0.4); transition: height 0.4s; min-height: 4px; }
.wbar.best   { background: var(--vp-lime); border-color: var(--vp-lime-hover); }
.wbar.missed { background: var(--vp-surface); border: 1.5px dashed var(--vp-border); border-bottom: none; }
.wday-lbl   { font-family: var(--font-display); font-size: 11px; font-weight: 800; color: var(--vp-hint); text-transform: uppercase; }
.wday-lbl.best { color: var(--vp-lime-text); }

/* ── Stat chips ──────────────────────────────────────── */
.stat-chips { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.stat-chip  {
  display: flex; align-items: center; gap: 10px;
  padding: 14px 16px; background: var(--vp-card);
  border: 1.5px solid var(--vp-border); border-radius: var(--vp-radius-md);
  box-shadow: var(--vp-shadow-sm);
}
.chip-ico { font-size: 22px; }
.chip-val { font-family: var(--font-display); font-size: 18px; font-weight: 900; color: var(--vp-text); }
.chip-lbl { font-size: 11px; color: var(--vp-hint); margin-top: 1px; }

/* ── Quick links ─────────────────────────────────────── */
.quick-links { display: flex; flex-direction: column; gap: 8px; }
.quick-link {
  display: flex; align-items: center; gap: 14px;
  padding: 16px 20px; background: var(--vp-card);
  border: 1.5px solid var(--vp-border); border-radius: var(--vp-radius-md);
  cursor: pointer; transition: all 0.12s; box-shadow: var(--vp-shadow-sm);
}
.quick-link:hover { border-color: var(--vp-lime); background: var(--vp-lime-light); transform: translateX(3px); }
.ql-ico   { font-size: 26px; flex-shrink: 0; }
.ql-title { font-family: var(--font-display); font-size: 14px; font-weight: 800; color: var(--vp-text); }
.ql-sub   { font-size: 12px; color: var(--vp-hint); margin-top: 2px; }
.ql-arrow { margin-left: auto; font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-muted); flex-shrink: 0; }
.ql-arrow.new-badge {
  padding: 3px 10px; border-radius: 20px;
  background: var(--vp-lime-light); color: var(--vp-lime-text);
  font-size: 11px;
}
</style>
