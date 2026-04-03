<template>
  <AppLayout :petMood="currentMood" :petName="petName" :petLevel="3" :streak="5">
    <div class="checkin-page">

      <!-- ── Header ────────────────────────────────────── -->
      <div class="page-header">
        <button class="back-btn vp-btn vp-btn-ghost vp-btn-sm" @click="$router.push('/home')">← Home</button>
        <div class="progress-header">
          <span class="vp-label">Question {{ currentQ + 1 }} of {{ questions.length }}</span>
          <div class="progress-track-full">
            <div class="progress-fill-full" :style="{ width: progressPct + '%' }"></div>
          </div>
        </div>
        <span class="vp-label">{{ Math.round(progressPct) }}% complete</span>
      </div>

      <!-- ── Main layout ───────────────────────────────── -->
      <div class="checkin-layout">

        <!-- Left: Pet reaction panel -->
        <div class="pet-panel vp-card" :class="currentMood">
          <div class="panel-label vp-label">Sprout's reaction</div>

          <div class="pet-reaction-area" :class="currentMood">
            <div class="reaction-pet">{{ reactionEmoji }}</div>
            <div class="reaction-bubble" :class="{ negative: isNegativeAnswer }">
              {{ reactionText }}
            </div>
          </div>

          <div class="mood-indicator">
            <div class="mood-track">
              <div class="mood-fill" :style="{ width: moodScore + '%', background: moodColor }"></div>
            </div>
            <div class="mood-labels">
              <span class="vp-small">Struggling</span>
              <span class="vp-small">Thriving</span>
            </div>
          </div>

          <div class="mood-chips">
            <div class="mood-chip" :class="currentMood">{{ moodLabel }}</div>
          </div>

          <div class="answered-preview" v-if="answeredQuestions.length">
            <div class="vp-label" style="margin-bottom:8px">Answered so far</div>
            <div class="answered-item" v-for="a in answeredQuestions" :key="a.qIndex">
              <span class="answered-cat">{{ a.cat }}</span>
              <span class="answered-emoji">{{ a.emoji }}</span>
            </div>
          </div>
        </div>

        <!-- Right: Question area -->
        <div class="question-panel">
          <Transition name="slide-up" mode="out-in">
            <div :key="currentQ" class="question-card vp-card">
              <div class="q-meta">
                <span class="vp-pill" :class="categoryPillClass">{{ currentQuestion.cat }}</span>
              </div>

              <h2 class="vp-h2 q-text">{{ currentQuestion.text }}</h2>
              <p class="vp-body q-sub">{{ currentQuestion.sub }}</p>

              <div class="options-grid">
                <button
                  v-for="(opt, i) in currentQuestion.options"
                  :key="i"
                  class="option-btn"
                  :class="{
                    selected: selectedAnswer === i,
                    positive: selectedAnswer === i && opt.score >= 0.7,
                    negative: selectedAnswer === i && opt.score < 0.4,
                    neutral:  selectedAnswer === i && opt.score >= 0.4 && opt.score < 0.7,
                  }"
                  @click="selectAnswer(i, opt)"
                >
                  <span class="opt-icon">{{ opt.icon }}</span>
                  <span class="opt-label">{{ opt.label }}</span>
                  <span class="opt-score-icon" v-if="selectedAnswer === i">
                    {{ opt.score >= 0.7 ? '✓' : opt.score < 0.4 ? '!' : '~' }}
                  </span>
                </button>
              </div>

              <div class="q-nav">
                <button class="vp-btn vp-btn-ghost" v-if="currentQ > 0" @click="prevQuestion">← Previous</button>
                <div style="flex:1"></div>
                <button
                  class="vp-btn vp-btn-primary vp-btn-lg"
                  :disabled="selectedAnswer === null"
                  @click="nextQuestion"
                >
                  {{ currentQ < questions.length - 1 ? 'Next question →' : 'See my results →' }}
                </button>
              </div>
            </div>
          </Transition>
        </div>

      </div>

      <p class="autosave-note vp-small">Progress is automatically saved. You can close and continue later.</p>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from './AppLayout.vue'

const router = useRouter()
const petName = ref('Sprout')
const currentQ = ref(0)
const selectedAnswer = ref(null)
const answers = ref([])

const questions = [
  {
    cat: 'Smoking', catColor: 'gray',
    text: 'Did you smoke today?',
    sub: 'Be honest — your pet won\'t judge you. Every answer helps us support you better.',
    options: [
      { label: 'No cigarettes at all',  icon: '🌟', score: 1.0 },
      { label: '1–5 cigarettes',         icon: '😐', score: 0.6 },
      { label: '6–10 cigarettes',        icon: '😟', score: 0.25 },
      { label: 'More than 10',           icon: '😢', score: 0.0 },
    ],
  },
  {
    cat: 'Sleep', catColor: 'blue',
    text: 'How did you sleep last night?',
    sub: 'Good sleep is one of the most powerful things you can do for your health.',
    options: [
      { label: '7–9 hours, well rested',  icon: '😴', score: 1.0 },
      { label: '5–6 hours, okay',          icon: '😊', score: 0.65 },
      { label: 'Under 5 hours',            icon: '😪', score: 0.3 },
      { label: 'Barely slept',             icon: '😫', score: 0.0 },
    ],
  },
  {
    cat: 'Exercise', catColor: 'green',
    text: 'Did you move your body today?',
    sub: 'Any movement counts — even a short walk makes a difference.',
    options: [
      { label: 'Full workout',             icon: '💪', score: 1.0 },
      { label: 'Walk or light stretch',    icon: '🚶', score: 0.7 },
      { label: 'A little movement',        icon: '🙂', score: 0.4 },
      { label: 'No exercise today',        icon: '😕', score: 0.1 },
    ],
  },
  {
    cat: 'Mood', catColor: 'purple',
    text: 'How has your mood been today?',
    sub: 'Your emotional wellbeing matters just as much as your physical health.',
    options: [
      { label: 'Great — feeling good!',    icon: '😄', score: 1.0 },
      { label: 'Pretty good overall',      icon: '😊', score: 0.75 },
      { label: 'A bit flat or tired',      icon: '😐', score: 0.4 },
      { label: 'Struggling today',         icon: '😔', score: 0.1 },
    ],
  },
  {
    cat: 'Hydration', catColor: 'teal',
    text: 'How much water did you drink today?',
    sub: 'Staying hydrated supports energy, mood and focus.',
    options: [
      { label: '8 or more glasses',        icon: '💧', score: 1.0 },
      { label: '5–7 glasses',              icon: '🥛', score: 0.7 },
      { label: '3–4 glasses',              icon: '😐', score: 0.4 },
      { label: 'Barely any water',         icon: '🥵', score: 0.1 },
    ],
  },
]

const currentQuestion = computed(() => questions[currentQ.value])
const progressPct = computed(() => ((currentQ.value + (selectedAnswer.value !== null ? 1 : 0)) / questions.length) * 100)

// Running mood score based on answers so far
const avgScore = computed(() => {
  if (!answers.value.length) return 0.6
  return answers.value.reduce((s, a) => s + a.score, 0) / answers.value.length
})
const moodScore = computed(() => Math.round(avgScore.value * 100))

const currentMood = computed(() => {
  const s = avgScore.value
  if (s >= 0.8) return 'thriving'
  if (s >= 0.6) return 'good'
  if (s >= 0.4) return 'neutral'
  if (s >= 0.2) return 'healing'
  return 'sick'
})

const isNegativeAnswer = computed(() => {
  if (selectedAnswer.value === null) return false
  return currentQuestion.value.options[selectedAnswer.value].score < 0.4
})

const reactionEmoji = computed(() => {
  if (selectedAnswer.value === null) return '😊'
  const score = currentQuestion.value.options[selectedAnswer.value].score
  if (score >= 0.8) return '😸'
  if (score >= 0.6) return '🐱'
  if (score >= 0.4) return '😺'
  if (score >= 0.2) return '🙀'
  return '😿'
})

const reactionText = computed(() => {
  if (selectedAnswer.value === null) return 'Waiting for your answer…'
  const score = currentQuestion.value.options[selectedAnswer.value].score
  if (score >= 0.8) return 'Amazing! That\'s exactly what I like to hear! 🌟'
  if (score >= 0.6) return 'Not bad at all — you\'re doing well!'
  if (score >= 0.4) return 'That\'s okay. Every day is a fresh start.'
  if (score >= 0.2) return 'I hear you. We\'ll get through this together 🤝'
  return 'It\'s okay to have hard days. I\'m right here with you 💙'
})

const moodColor = computed(() => {
  if (moodScore.value >= 80) return '#7EC800'
  if (moodScore.value >= 60) return '#A0D040'
  if (moodScore.value >= 40) return '#C8C800'
  if (moodScore.value >= 20) return '#E8A020'
  return '#D94040'
})

const moodLabel = computed(() => ({
  thriving: '✦ Sprout is thriving!',
  good:     'Sprout is doing well',
  neutral:  'Sprout feels okay',
  healing:  'Sprout needs some rest',
  sick:     'Sprout is feeling sick',
}[currentMood.value]))

const categoryPillClass = computed(() => ({
  gray: 'vp-pill-gray', blue: 'vp-pill-green', green: 'vp-pill-green',
  purple: 'vp-pill-lime', teal: 'vp-pill-lime',
}[currentQuestion.value.catColor]))

const answeredQuestions = computed(() => answers.value.map((a, i) => ({
  qIndex: i,
  cat: questions[i].cat,
  emoji: questions[i].options[a.optionIdx].icon,
})))

function selectAnswer(idx, opt) {
  selectedAnswer.value = idx
}

function nextQuestion() {
  if (selectedAnswer.value === null) return
  const opt = currentQuestion.value.options[selectedAnswer.value]
  answers.value[currentQ.value] = { score: opt.score, optionIdx: selectedAnswer.value }

  if (currentQ.value < questions.length - 1) {
    currentQ.value++
    selectedAnswer.value = null
  } else {
    // Submit: useCheckInStore().submit(answers.value) → navigate
    router.push('/checkin/result')
  }
}

function prevQuestion() {
  if (currentQ.value > 0) {
    currentQ.value--
    selectedAnswer.value = answers.value[currentQ.value]?.optionIdx ?? null
  }
}
</script>

<style scoped>
@import './vitapet-theme.css';

.checkin-page { display: flex; flex-direction: column; gap: 24px; }

/* ── Header ──────────────────────────────────────────── */
.page-header {
  display: flex; align-items: center; gap: 20px;
}
.progress-header { flex: 1; display: flex; flex-direction: column; gap: 7px; }
.progress-track-full {
  height: 8px; background: var(--vp-surface); border-radius: 4px;
  border: 1.5px solid var(--vp-border); overflow: hidden;
}
.progress-fill-full {
  height: 100%; background: var(--vp-lime); border-radius: 4px; transition: width 0.4s ease;
}

/* ── Layout ──────────────────────────────────────────── */
.checkin-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 24px;
  align-items: start;
}

/* ── Pet panel ───────────────────────────────────────── */
.pet-panel {
  display: flex; flex-direction: column; gap: 16px;
  padding: 20px; transition: border-color 0.4s;
}
.pet-panel.thriving { border-color: var(--vp-thriving-ring); }
.pet-panel.healing  { border-color: var(--vp-healing-ring); }
.pet-panel.sick     { border-color: var(--vp-sick-ring); }

.pet-reaction-area {
  border-radius: var(--vp-radius-md);
  padding: 20px 16px;
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  transition: background 0.4s;
}
.pet-reaction-area.thriving { background: var(--vp-thriving-bg); }
.pet-reaction-area.good     { background: var(--vp-good-bg); }
.pet-reaction-area.neutral  { background: var(--vp-neutral-bg); }
.pet-reaction-area.healing  { background: var(--vp-healing-bg); }
.pet-reaction-area.sick     { background: var(--vp-sick-bg); }

.reaction-pet {
  font-size: 64px; line-height: 1;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.1));
  transition: font-size 0.2s;
  animation: pet-float 3s ease-in-out infinite;
}
@keyframes pet-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

.reaction-bubble {
  font-family: var(--font-display);
  font-size: 12px; font-weight: 700;
  color: var(--vp-text);
  text-align: center;
  padding: 8px 12px;
  background: rgba(255,255,255,0.7);
  border-radius: 10px;
  line-height: 1.5;
  transition: background 0.3s;
}
.reaction-bubble.negative { background: rgba(255,232,232,0.9); color: var(--vp-danger); }

.mood-track {
  height: 10px; background: var(--vp-surface); border-radius: 5px;
  border: 1.5px solid var(--vp-border); overflow: hidden;
}
.mood-fill { height: 100%; border-radius: 5px; transition: width 0.5s, background 0.5s; }
.mood-labels { display: flex; justify-content: space-between; margin-top: 5px; }

.mood-chips { display: flex; }
.mood-chip {
  font-family: var(--font-display); font-size: 12px; font-weight: 800;
  padding: 6px 14px; border-radius: 20px; transition: all 0.3s;
}
.mood-chip.thriving { background: var(--vp-lime-light); color: var(--vp-lime-text); }
.mood-chip.good     { background: var(--vp-good-bg); color: var(--vp-success); border: 1.5px solid var(--vp-success); }
.mood-chip.neutral  { background: var(--vp-neutral-bg); color: var(--vp-muted); border: 1.5px solid var(--vp-border); }
.mood-chip.healing  { background: var(--vp-healing-bg); color: var(--vp-warning); border: 1.5px solid var(--vp-warning); }
.mood-chip.sick     { background: var(--vp-sick-bg); color: var(--vp-danger); border: 1.5px solid var(--vp-danger); }

.answered-preview { border-top: 1.5px solid var(--vp-border); padding-top: 14px; }
.answered-item { display: flex; justify-content: space-between; align-items: center; padding: 5px 0; border-bottom: 1px solid var(--vp-border); }
.answered-cat  { font-family: var(--font-display); font-size: 12px; font-weight: 700; color: var(--vp-muted); }
.answered-emoji{ font-size: 18px; }

/* ── Question card ───────────────────────────────────── */
.question-card { padding: 36px 40px; }
.q-meta { margin-bottom: 16px; }
.q-text { margin-bottom: 8px; }
.q-sub  { margin-bottom: 32px; }

.options-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-bottom: 32px;
}
.option-btn {
  display: flex; align-items: center; gap: 14px;
  padding: 18px 20px;
  border: 2.5px solid var(--vp-border);
  border-radius: var(--vp-radius-lg);
  background: var(--vp-card);
  cursor: pointer; text-align: left;
  font-family: var(--font-display); font-size: 14px; font-weight: 700;
  color: var(--vp-text);
  transition: all 0.15s;
  position: relative;
}
.option-btn:hover    { border-color: var(--vp-lime); background: var(--vp-lime-light); transform: translateY(-2px); box-shadow: var(--vp-shadow-sm); }
.option-btn.positive { border-color: var(--vp-lime); background: var(--vp-lime-light); color: var(--vp-lime-text); }
.option-btn.neutral  { border-color: #E8C840; background: #FFFDE6; color: #6B5A00; }
.option-btn.negative { border-color: var(--vp-danger); background: var(--vp-danger-bg); color: var(--vp-danger); }
.opt-icon  { font-size: 28px; flex-shrink: 0; }
.opt-label { flex: 1; }
.opt-score-icon {
  width: 22px; height: 22px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 900; flex-shrink: 0;
  background: rgba(255,255,255,0.6);
}

.q-nav { display: flex; align-items: center; gap: 12px; }
.vp-btn:disabled { opacity: 0.4; pointer-events: none; }

.autosave-note { text-align: center; }

/* ── Transitions ─────────────────────────────────────── */
.slide-up-enter-active, .slide-up-leave-active { transition: all 0.25s ease; }
.slide-up-enter-from { opacity: 0; transform: translateY(12px); }
.slide-up-leave-to   { opacity: 0; transform: translateY(-12px); }
</style>
