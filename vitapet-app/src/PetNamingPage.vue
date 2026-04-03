<template>
  <div class="naming-shell">
    <div class="naming-left">
      <div class="brand-row">
        <span style="font-size:26px">🥚</span>
        <span class="brand-text">VitaPet</span>
      </div>
      <div class="hatching-stage" :class="animating ? 'shake' : ''">
        <div class="stage-glow"></div>
        <div class="pet-display">{{ animating ? '🥚' : '🐣' }}</div>
        <div class="pet-sparkles" v-if="!animating">
          <span class="sparkle" v-for="i in 6" :key="i">✦</span>
        </div>
      </div>
      <p class="stage-caption">{{ animating ? 'Hatching...' : 'Your pet has arrived!' }}</p>
    </div>

    <div class="naming-right">
      <div class="naming-card">
        <div class="vp-label" style="margin-bottom:12px">Final step — make it personal</div>
        <h1 class="vp-h1">Name your<br>companion</h1>
        <p class="vp-body" style="margin: 14px 0 36px;">
          Your pet will carry this name through every check-in, every badge, and every level-up.
          Make it meaningful.
        </p>

        <div class="name-input-wrap">
          <input
            v-model="petName"
            class="name-input"
            type="text"
            placeholder="Enter a name…"
            maxlength="7"
            @input="validateName"
            autofocus
          />
          <div class="char-row">
            <span class="char-count" :class="{ warn: petName.length >= 6 }">{{ petName.length }} / 7</span>
            <span class="char-hint">Max 7 characters</span>
          </div>
          <p class="name-error" v-if="nameError">{{ nameError }}</p>
        </div>

        <!-- Preview -->
        <div class="name-preview" v-if="petName && !nameError">
          <div class="preview-pet">🐱</div>
          <div>
            <div class="preview-name">{{ petName }}</div>
            <div class="preview-sub">Level 1 · Ready to hatch</div>
          </div>
        </div>

        <div class="naming-tips">
          <div class="tip-item" v-for="t in tips" :key="t">
            <span class="tip-bullet">→</span>
            <span>{{ t }}</span>
          </div>
        </div>

        <button
          class="vp-btn vp-btn-primary vp-btn-lg vp-btn-full"
          :disabled="!petName || !!nameError"
          @click="confirmName"
          style="margin-top: 32px;"
        >
          Meet {{ petName || 'my pet' }}! 🎉
        </button>

        <div class="vp-disclaimer" style="margin-top: 16px;">
          Inappropriate names are automatically filtered before saving.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router   = useRouter()
const petName  = ref('')
const nameError = ref('')
const animating = ref(true)

// Simulate hatching animation
onMounted(() => {
  setTimeout(() => { animating.value = false }, 1800)
})

const blockedWords = ['hate', 'kill', 'dead'] // extend with full blocklist

const tips = [
  'Short names look great on the home screen',
  'You can choose any name up to 7 characters',
  'Letters, numbers and most symbols are allowed',
]

function validateName() {
  nameError.value = ''
  const n = petName.value.toLowerCase()
  if (blockedWords.some(w => n.includes(w))) {
    nameError.value = 'That name isn\'t allowed. Please choose a different one.'
  }
}

function confirmName() {
  validateName()
  if (nameError.value) return
  // Save to store: usePetStore().setName(petName.value)
  router.push('/home')
}
</script>

<style scoped>
@import './vitapet-theme.css';

.naming-shell {
  display: flex;
  min-height: 100vh;
}

/* ── Left panel ──────────────────────────────────────── */
.naming-left {
  width: 44%;
  background: var(--vp-lime);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  position: relative;
  overflow: hidden;
}
.naming-left::before {
  content: '';
  position: absolute;
  width: 500px; height: 500px;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
  bottom: -200px; right: -150px;
}

.brand-row {
  display: flex; align-items: center; gap: 10px;
  position: absolute; top: 40px; left: 48px;
}
.brand-text { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-lime-text); }

.hatching-stage {
  position: relative;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 24px;
}
.hatching-stage.shake { animation: shake 0.15s ease-in-out 6; }
@keyframes shake {
  0%,100% { transform: translateX(0); }
  25%      { transform: translateX(-6px) rotate(-3deg); }
  75%      { transform: translateX(6px) rotate(3deg); }
}

.stage-glow {
  position: absolute;
  width: 240px; height: 240px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  filter: blur(30px);
}
.pet-display {
  font-size: 144px;
  line-height: 1;
  position: relative; z-index: 1;
  filter: drop-shadow(0 12px 32px rgba(0,0,0,0.12));
  animation: float 3s ease-in-out infinite;
}
@keyframes float {
  0%,100% { transform: translateY(0); }
  50%      { transform: translateY(-12px); }
}

.pet-sparkles {
  position: absolute; inset: 0;
  pointer-events: none;
}
.sparkle {
  position: absolute;
  font-size: 24px;
  color: var(--vp-lime-text);
  opacity: 0.5;
  animation: sparkle-pop 1.2s ease-out forwards;
}
.sparkle:nth-child(1) { top: 0;   left: 50%;  animation-delay: 0s; }
.sparkle:nth-child(2) { top: 20%; right: 5%;  animation-delay: 0.1s; }
.sparkle:nth-child(3) { bottom: 10%; right: 15%; animation-delay: 0.2s; }
.sparkle:nth-child(4) { bottom: 0;  left: 50%; animation-delay: 0.15s; }
.sparkle:nth-child(5) { top: 20%;  left: 5%;  animation-delay: 0.05s; }
.sparkle:nth-child(6) { bottom: 20%; left: 15%; animation-delay: 0.25s; }
@keyframes sparkle-pop {
  0%   { opacity: 0; transform: scale(0) rotate(0); }
  50%  { opacity: 0.8; transform: scale(1.3) rotate(180deg); }
  100% { opacity: 0; transform: scale(1) rotate(360deg); }
}

.stage-caption {
  font-family: var(--font-display);
  font-size: 18px; font-weight: 800;
  color: var(--vp-lime-text);
  position: relative; z-index: 1;
}

/* ── Right form panel ───────────────────────────────── */
.naming-right {
  flex: 1;
  background: var(--vp-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 64px 80px;
}

.naming-card { width: 100%; max-width: 480px; }

.name-input-wrap { margin-bottom: 24px; }
.name-input {
  width: 100%;
  padding: 18px 20px;
  border: 3px solid var(--vp-border);
  border-radius: var(--vp-radius-lg);
  font-family: var(--font-display);
  font-size: 32px; font-weight: 900;
  color: var(--vp-text); background: var(--vp-card);
  text-align: center; outline: none;
  transition: border 0.15s, box-shadow 0.15s;
}
.name-input:focus { border-color: var(--vp-lime); box-shadow: 0 0 0 6px rgba(192,241,53,0.2); }

.char-row   { display: flex; justify-content: space-between; margin-top: 8px; }
.char-count { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-hint); }
.char-count.warn { color: var(--vp-warning); }
.char-hint  { font-size: 12px; color: var(--vp-hint); }
.name-error { font-family: var(--font-display); font-size: 13px; font-weight: 700; color: var(--vp-danger); margin-top: 8px; }

.name-preview {
  display: flex; align-items: center; gap: 16px;
  padding: 16px 20px; margin-bottom: 24px;
  background: var(--vp-lime-light); border: 2px solid rgba(192,241,53,0.6);
  border-radius: var(--vp-radius-lg);
}
.preview-pet  { font-size: 40px; }
.preview-name { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-lime-text); }
.preview-sub  { font-size: 13px; color: rgba(37,61,0,0.65); margin-top: 2px; }

.naming-tips { display: flex; flex-direction: column; gap: 8px; }
.tip-item    { display: flex; gap: 10px; font-size: 13px; color: var(--vp-muted); }
.tip-bullet  { color: var(--vp-lime-text); font-weight: 800; flex-shrink: 0; }

.vp-btn:disabled { opacity: 0.4; pointer-events: none; }
</style>
