<template>
  <AppLayout :petMood="resultMood" petName="Sprout" :petLevel="3" :streak="5">
    <div class="result-page">

      <!-- ── Hero ──────────────────────────────────────── -->
      <div class="result-hero" :class="resultMood">
        <div class="hero-pet">{{ petEmoji }}</div>
        <div class="hero-text">
          <div class="vp-label" style="margin-bottom:8px">Today's check-in complete</div>
          <h1 class="vp-h1">{{ resultHeadline }}</h1>
          <p class="vp-body" style="margin-top:10px">{{ resultSubline }}</p>
          <div class="xp-award">
            <span class="xp-star">⭐</span>
            <span class="xp-val">+{{ xpEarned }} XP earned today!</span>
          </div>
        </div>
      </div>

      <!-- ── Main grid ─────────────────────────────────── -->
      <div class="result-grid">

        <!-- Scores -->
        <div class="vp-card scores-card">
          <div class="card-head">
            <span class="vp-label">Category scores</span>
            <span class="vp-pill vp-pill-lime">Overall: {{ overallScore }}%</span>
          </div>
          <div class="scores-list">
            <div class="score-row" v-for="s in categoryScores" :key="s.cat">
              <div class="score-left">
                <span class="score-ico">{{ s.icon }}</span>
                <span class="score-cat">{{ s.cat }}</span>
              </div>
              <div class="score-bar-wrap">
                <div class="score-track">
                  <div class="score-fill" :style="{ width: s.pct + '%', background: s.color }"></div>
                </div>
                <span class="score-pct" :style="{ color: s.color }">{{ s.pct }}%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Streak + XP -->
        <div class="side-col">
          <div class="vp-card streak-card">
            <div class="vp-label" style="margin-bottom:12px">Streak</div>
            <div class="streak-display">
              <span class="streak-flame">🔥</span>
              <span class="streak-num">5 days</span>
            </div>
            <div class="vp-progress-track" style="margin-top:12px">
              <div class="vp-progress-fill" style="width:71%"></div>
            </div>
            <p class="vp-small" style="margin-top:8px">2 more days for the 7-day badge!</p>
          </div>

          <div class="vp-card xp-card">
            <div class="vp-label" style="margin-bottom:12px">Level progress</div>
            <div class="level-display">
              <span class="level-num">Level 3</span>
              <span class="vp-pill vp-pill-lime">120 / 200 XP</span>
            </div>
            <div class="vp-progress-track" style="margin-top:10px">
              <div class="vp-progress-fill" style="width:60%"></div>
            </div>
            <p class="vp-small" style="margin-top:8px">80 XP until Level 4 — keep going!</p>
          </div>

          <div class="vp-card nudge-card" v-if="nudge">
            <span class="nudge-ico">{{ nudge.icon }}</span>
            <div>
              <div class="nudge-title">{{ nudge.title }}</div>
              <p class="vp-small">{{ nudge.body }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- ── CTA row ───────────────────────────────────── -->
      <div class="cta-row">
        <button class="vp-btn vp-btn-primary vp-btn-lg" @click="$router.push('/home')">
          Back to Sprout →
        </button>
        <button class="vp-btn vp-btn-ghost" @click="$router.push('/chat')">
          💬 Chat with Sprout
        </button>
        <button class="vp-btn vp-btn-ghost" @click="$router.push('/badges')">
          🏅 View badges
        </button>
      </div>

      <div class="vp-disclaimer" style="max-width:600px;margin:0 auto">
        VitaPet is for motivation only — not medical advice. Please speak to a GP or health professional for support.
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from './vitapet-app/src/AppLayout.vue'

const router = useRouter()

// In production: pull from useCheckInStore().latestResult
const overallScore = 76
const xpEarned     = 30

const categoryScores = [
  { cat: 'Smoking',    icon: '🚬', pct: 90, color: '#2D7A3F' },
  { cat: 'Sleep',      icon: '😴', pct: 75, color: '#2D7A3F' },
  { cat: 'Exercise',   icon: '💪', pct: 60, color: '#B87000' },
  { cat: 'Mood',       icon: '😊', pct: 80, color: '#2D7A3F' },
  { cat: 'Hydration',  icon: '💧', pct: 70, color: '#2D7A3F' },
]

const resultMood = computed(() => {
  if (overallScore >= 80) return 'thriving'
  if (overallScore >= 60) return 'good'
  if (overallScore >= 40) return 'neutral'
  if (overallScore >= 20) return 'healing'
  return 'sick'
})

const petEmoji = computed(() => ({
  thriving: '😸', good: '🐱', neutral: '😺', healing: '🙀', sick: '😿',
}[resultMood.value]))

const resultHeadline = computed(() => ({
  thriving: 'Sprout is thriving! 🎉',
  good:     'Sprout is doing really well!',
  neutral:  'Sprout is hanging in there.',
  healing:  'Sprout needs some extra care.',
  sick:     'Sprout is having a tough day.',
}[resultMood.value]))

const resultSubline = computed(() => ({
  thriving: 'What a fantastic day. Your choices today are making a real difference.',
  good:     'Solid effort today. A few more consistent days and Sprout will be thriving!',
  neutral:  'That\'s okay — every day is different. Tomorrow is a fresh start.',
  healing:  'It\'s been a hard day, but Sprout is with you. We\'ll get through this together.',
  sick:     'No judgement here. Slips are part of the journey, not the end. I\'m still here.',
}[resultMood.value]))

const nudge = computed(() => {
  const low = categoryScores.filter(s => s.pct < 60)
  if (!low.length) return null
  const weakest = low.sort((a,b) => a.pct - b.pct)[0]
  return {
    icon: weakest.icon,
    title: `Try to improve your ${weakest.cat.toLowerCase()} tomorrow`,
    body: `This was your lowest score today at ${weakest.pct}%. Small improvements here will boost Sprout's energy quickly.`,
  }
})
</script>

<style scoped>
@import './vitapet-theme.css';

.result-page { display: flex; flex-direction: column; gap: 28px; }

/* ── Hero ────────────────────────────────────────────── */
.result-hero {
  border-radius: var(--vp-radius-xl);
  padding: 40px 48px;
  display: flex; align-items: center; gap: 40px;
  transition: background 0.4s, border-color 0.4s;
  border: 2px solid var(--vp-border);
}
.result-hero.thriving { background: var(--vp-thriving-bg); border-color: var(--vp-thriving-ring); }
.result-hero.good     { background: var(--vp-good-bg);     border-color: var(--vp-good-ring); }
.result-hero.neutral  { background: var(--vp-neutral-bg);  border-color: var(--vp-neutral-ring); }
.result-hero.healing  { background: var(--vp-healing-bg);  border-color: var(--vp-healing-ring); }
.result-hero.sick     { background: var(--vp-sick-bg);     border-color: var(--vp-sick-ring); }

.hero-pet {
  font-size: 100px; line-height: 1;
  filter: drop-shadow(0 8px 20px rgba(0,0,0,0.1));
  flex-shrink: 0;
  animation: pet-float 3s ease-in-out infinite;
}
@keyframes pet-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

.xp-award {
  display: inline-flex; align-items: center; gap: 10px;
  margin-top: 18px; padding: 10px 20px;
  background: rgba(255,255,255,0.65);
  border-radius: 40px; border: 1.5px solid rgba(255,255,255,0.8);
  backdrop-filter: blur(4px);
}
.xp-star { font-size: 20px; }
.xp-val  { font-family: var(--font-display); font-size: 16px; font-weight: 900; color: var(--vp-lime-text); }

/* ── Result grid ─────────────────────────────────────── */
.result-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 20px;
  align-items: start;
}

.scores-card { padding: 28px; }
.card-head   { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }

.scores-list { display: flex; flex-direction: column; gap: 16px; }
.score-row   { display: flex; align-items: center; gap: 20px; }
.score-left  { display: flex; align-items: center; gap: 10px; width: 130px; flex-shrink: 0; }
.score-ico   { font-size: 22px; }
.score-cat   { font-family: var(--font-display); font-size: 14px; font-weight: 800; color: var(--vp-text); }
.score-bar-wrap { flex: 1; display: flex; align-items: center; gap: 12px; }
.score-track { flex: 1; height: 10px; background: var(--vp-surface); border-radius: 5px; border: 1.5px solid var(--vp-border); overflow: hidden; }
.score-fill  { height: 100%; border-radius: 5px; transition: width 0.6s ease; }
.score-pct   { font-family: var(--font-display); font-size: 14px; font-weight: 900; width: 38px; text-align: right; }

/* ── Side col ────────────────────────────────────────── */
.side-col { display: flex; flex-direction: column; gap: 14px; }

.streak-card  { padding: 20px; }
.streak-display { display: flex; align-items: center; gap: 12px; }
.streak-flame { font-size: 32px; }
.streak-num   { font-family: var(--font-display); font-size: 28px; font-weight: 900; color: var(--vp-text); }

.xp-card    { padding: 20px; }
.level-display { display: flex; align-items: center; justify-content: space-between; }
.level-num  { font-family: var(--font-display); font-size: 20px; font-weight: 900; color: var(--vp-text); }

.nudge-card {
  padding: 18px; display: flex; gap: 14px; align-items: flex-start;
  background: var(--vp-warning-bg); border-color: rgba(232,160,32,0.4);
}
.nudge-ico   { font-size: 28px; flex-shrink: 0; }
.nudge-title { font-family: var(--font-display); font-size: 14px; font-weight: 800; color: var(--vp-text); margin-bottom: 4px; }

/* ── CTA row ─────────────────────────────────────────── */
.cta-row { display: flex; gap: 14px; align-items: center; }
</style>
