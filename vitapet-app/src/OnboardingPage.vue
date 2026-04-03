<template>
  <div class="onboard-shell">

    <!-- Left: progress + context -->
    <div class="onboard-left">
      <div class="brand-row">
        <span style="font-size:26px">🥚</span>
        <span class="brand-text">VitaPet</span>
      </div>

      <div class="steps-list">
        <div class="step-item" v-for="(s, i) in steps" :key="i" :class="{ done: i < currentStep, active: i === currentStep }">
          <div class="step-dot">
            <span v-if="i < currentStep">✓</span>
            <span v-else>{{ i + 1 }}</span>
          </div>
          <div>
            <div class="step-title">{{ s.title }}</div>
            <div class="step-sub">{{ s.sub }}</div>
          </div>
        </div>
      </div>

      <div class="onboard-tip">
        <span class="tip-ico">💡</span>
        <p>Your habit choice only customises your pet's messages and milestones — it does <strong>not</strong> affect your scoring.</p>
      </div>
    </div>

    <!-- Right: step content -->
    <div class="onboard-right">

      <!-- Step 0: Choose habit -->
      <div v-if="currentStep === 0" class="step-content">
        <div class="vp-label" style="margin-bottom:10px">Step 1 of 2</div>
        <h1 class="vp-h1">What do you want<br>to work on?</h1>
        <p class="vp-body step-body">Choose the habit your pet will help you track and celebrate.</p>

        <div class="habit-grid">
          <button
            v-for="h in habits"
            :key="h.id"
            class="habit-card"
            :class="{ selected: selectedHabit === h.id }"
            @click="selectedHabit = h.id"
          >
            <span class="habit-ico">{{ h.icon }}</span>
            <div class="habit-name">{{ h.label }}</div>
            <div class="habit-desc">{{ h.desc }}</div>
            <div class="habit-check" v-if="selectedHabit === h.id">✓</div>
          </button>
        </div>

        <div class="step-footer">
          <button class="vp-btn vp-btn-primary vp-btn-lg" :disabled="!selectedHabit" @click="currentStep = 1">
            Continue — hatch my pet →
          </button>
          <p class="vp-small" style="margin-top:12px">All questions score at Year 8 reading level or below (Flesch-Kincaid)</p>
        </div>
      </div>

      <!-- Step 1: Reading level confirmation / quick note -->
      <div v-if="currentStep === 1" class="step-content">
        <div class="vp-label" style="margin-bottom:10px">Step 2 of 2</div>
        <h1 class="vp-h1">A few quick things<br>before you begin</h1>
        <p class="vp-body step-body">Read these so you know what to expect from VitaPet.</p>

        <div class="info-cards">
          <div class="info-card" v-for="c in infoCards" :key="c.title">
            <span class="info-ico">{{ c.icon }}</span>
            <div>
              <div class="info-title">{{ c.title }}</div>
              <div class="info-body">{{ c.body }}</div>
            </div>
          </div>
        </div>

        <div class="consent-row">
          <input type="checkbox" id="consent" v-model="consented" class="consent-check" />
          <label for="consent" class="consent-label">
            I understand VitaPet is for motivation only and not a substitute for medical advice.
          </label>
        </div>

        <div class="step-footer" style="display:flex;gap:12px">
          <button class="vp-btn vp-btn-ghost" @click="currentStep = 0">← Back</button>
          <button class="vp-btn vp-btn-primary vp-btn-lg" :disabled="!consented" @click="goToNaming" style="flex:1">
            Let's hatch my pet! 🎉
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentStep  = ref(0)
const selectedHabit = ref(null)
const consented    = ref(false)

const steps = [
  { title: 'Choose your habit', sub: 'What you want to improve' },
  { title: 'Quick briefing',    sub: 'Know what to expect' },
  { title: 'Name your pet',     sub: 'Make it personal' },
]

const habits = [
  { id: 'smoking',      icon: '🚬', label: 'Smoking',      desc: 'Track smoke-free days' },
  { id: 'alcohol',      icon: '🍺', label: 'Alcohol',       desc: 'Reduce drinking habits' },
  { id: 'gaming',       icon: '🎮', label: 'Gaming',        desc: 'Manage screen time' },
  { id: 'social-media', icon: '📱', label: 'Social media',  desc: 'Cut mindless scrolling' },
]

const infoCards = [
  { icon: '🐱', title: 'Your pet reacts to your choices', body: 'Every daily check-in changes your pet\'s mood, appearance and environment in real time.' },
  { icon: '💬', title: 'AI-powered wellness chat', body: 'Chat with your pet for personalised, non-judgemental guidance. Limited to 20 messages per day.' },
  { icon: '🏥', title: 'Not medical advice', body: 'VitaPet is a motivation tool. For health concerns, please speak to a GP or qualified professional.' },
  { icon: '🔒', title: 'Your data is yours', body: 'Health data is encrypted and stored securely. We never sell or share your personal information.' },
]

function goToNaming() {
  // Save selectedHabit to store: useOnboardingStore().setHabit(selectedHabit.value)
  router.push('/onboarding/name')
}
</script>

<style scoped>
@import './vitapet-theme.css';

.onboard-shell {
  display: flex;
  min-height: 100vh;
}

/* ── Left ────────────────────────────────────────────── */
.onboard-left {
  width: 320px;
  background: var(--vp-card);
  border-right: 1.5px solid var(--vp-border);
  padding: 40px 32px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  flex-shrink: 0;
}
.brand-row  { display: flex; align-items: center; gap: 10px; }
.brand-text { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-text); }

.steps-list { display: flex; flex-direction: column; gap: 20px; }
.step-item  { display: flex; align-items: flex-start; gap: 14px; }
.step-dot {
  width: 32px; height: 32px; border-radius: 50%;
  background: var(--vp-surface); border: 2px solid var(--vp-border);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 13px; font-weight: 800;
  color: var(--vp-hint); flex-shrink: 0; transition: all 0.2s;
}
.step-item.done  .step-dot { background: var(--vp-lime); border-color: var(--vp-lime); color: var(--vp-lime-text); }
.step-item.active .step-dot { background: var(--vp-lime-light); border-color: var(--vp-lime); color: var(--vp-lime-text); }
.step-title { font-family: var(--font-display); font-size: 14px; font-weight: 800; color: var(--vp-text); }
.step-sub   { font-size: 12px; color: var(--vp-hint); margin-top: 2px; }
.step-item.done  .step-title, .step-item.done  .step-sub  { color: var(--vp-muted); }

.onboard-tip {
  display: flex; gap: 12px; padding: 14px 16px;
  background: var(--vp-lime-light); border-radius: var(--vp-radius-md);
  border: 1.5px solid rgba(192,241,53,0.5);
  font-size: 13px; color: var(--vp-lime-text); line-height: 1.55;
  margin-top: auto;
}
.tip-ico { font-size: 18px; flex-shrink: 0; }

/* ── Right ───────────────────────────────────────────── */
.onboard-right {
  flex: 1;
  background: var(--vp-bg);
  padding: 64px 80px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
}
.step-content { width: 100%; max-width: 680px; }
.step-body { margin: 12px 0 36px; }

/* Habit grid */
.habit-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 36px;
}
.habit-card {
  position: relative;
  padding: 28px 24px;
  border-radius: var(--vp-radius-xl);
  border: 2.5px solid var(--vp-border);
  background: var(--vp-card);
  text-align: left;
  cursor: pointer;
  transition: all 0.15s;
  box-shadow: var(--vp-shadow-sm);
}
.habit-card:hover    { border-color: var(--vp-lime); transform: translateY(-2px); box-shadow: var(--vp-shadow-md); }
.habit-card.selected { border-color: var(--vp-lime); background: var(--vp-lime-light); }
.habit-ico  { font-size: 40px; display: block; margin-bottom: 12px; }
.habit-name { font-family: var(--font-display); font-size: 18px; font-weight: 900; color: var(--vp-text); margin-bottom: 4px; }
.habit-desc { font-size: 13px; color: var(--vp-muted); }
.habit-check {
  position: absolute; top: 16px; right: 16px;
  width: 28px; height: 28px; border-radius: 50%;
  background: var(--vp-lime); color: var(--vp-lime-text);
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 900; font-family: var(--font-display);
}

/* Info cards step */
.info-cards { display: flex; flex-direction: column; gap: 14px; margin-bottom: 28px; }
.info-card  { display: flex; gap: 16px; padding: 18px; background: var(--vp-card); border: 1.5px solid var(--vp-border); border-radius: var(--vp-radius-md); }
.info-ico   { font-size: 26px; flex-shrink: 0; }
.info-title { font-family: var(--font-display); font-size: 15px; font-weight: 800; color: var(--vp-text); margin-bottom: 4px; }
.info-body  { font-size: 13px; color: var(--vp-muted); line-height: 1.55; }

.consent-row { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 28px; padding: 16px; background: var(--vp-lime-light); border-radius: var(--vp-radius-md); border: 1.5px solid rgba(192,241,53,0.5); }
.consent-check { width: 18px; height: 18px; margin-top: 2px; accent-color: var(--vp-lime); flex-shrink: 0; }
.consent-label { font-size: 14px; color: var(--vp-lime-text); line-height: 1.55; font-weight: 600; cursor: pointer; }

.step-footer { display: flex; flex-direction: column; align-items: flex-start; }
.vp-btn:disabled { opacity: 0.4; pointer-events: none; }
</style>
