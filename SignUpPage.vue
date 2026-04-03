<template>
  <div class="auth-shell">

    <!-- Left panel: branding -->
    <div class="auth-left">
      <div class="auth-brand">
        <span class="brand-egg">🥚</span>
        <span class="brand-name">VitaPet</span>
      </div>

      <div class="auth-hero">
        <div class="hero-pet">😸</div>
        <h1 class="vp-display hero-headline">Your healthy<br>life starts<br>with one egg.</h1>
        <p class="vp-body hero-body">
          Choose a habit. Hatch your pet. Watch them grow as you build better days — one check-in at a time.
        </p>
      </div>

      <div class="auth-features">
        <div class="feature-pill" v-for="f in features" :key="f.icon">
          <span class="feature-ico">{{ f.icon }}</span>
          <span>{{ f.text }}</span>
        </div>
      </div>
    </div>

    <!-- Right panel: form -->
    <div class="auth-right">
      <div class="auth-card">
        <div class="auth-toggle">
          <button class="toggle-btn" :class="{ active: mode === 'signup' }" @click="mode = 'signup'">Sign up</button>
          <button class="toggle-btn" :class="{ active: mode === 'login' }"  @click="mode = 'login'">Log in</button>
        </div>

        <template v-if="mode === 'signup'">
          <h2 class="vp-h2 form-title">Create your account</h2>
          <p class="vp-body form-sub">Free to join. No credit card needed.</p>

          <div class="form-group">
            <label class="vp-label-text">Full name</label>
            <input v-model="form.name" class="vp-input" type="text" placeholder="Alex Johnson" />
          </div>
          <div class="form-group">
            <label class="vp-label-text">Email address</label>
            <input v-model="form.email" class="vp-input" type="email" placeholder="you@example.com" />
            <p class="field-error" v-if="errors.email">{{ errors.email }}</p>
          </div>
          <div class="form-group">
            <label class="vp-label-text">Password <span class="req-hint">(8+ characters)</span></label>
            <input v-model="form.password" class="vp-input" type="password" placeholder="Create a strong password" />
            <div class="password-strength" v-if="form.password">
              <div class="ps-track"><div class="ps-fill" :style="{ width: pwStrength + '%', background: pwColor }"></div></div>
              <span class="ps-label" :style="{ color: pwColor }">{{ pwLabel }}</span>
            </div>
          </div>

          <button class="vp-btn vp-btn-primary vp-btn-full vp-btn-lg cta-btn" @click="handleSignup">
            Create my account →
          </button>

          <p class="form-legal">
            By signing up you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            Passwords are stored as cryptographic hashes — never plain text.
          </p>
        </template>

        <template v-else>
          <h2 class="vp-h2 form-title">Welcome back</h2>
          <p class="vp-body form-sub">Your pet has been waiting for you.</p>

          <div class="form-group">
            <label class="vp-label-text">Email address</label>
            <input v-model="form.email" class="vp-input" type="email" placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label class="vp-label-text">Password</label>
            <input v-model="form.password" class="vp-input" type="password" placeholder="Your password" />
            <a href="#" class="forgot-link">Forgot password?</a>
          </div>

          <button class="vp-btn vp-btn-primary vp-btn-full vp-btn-lg cta-btn" @click="handleLogin">
            Log in to VitaPet →
          </button>
        </template>

        <div class="vp-disclaimer" style="margin-top: 20px;">
          VitaPet is for motivation only — not medical advice.
          Please speak to a doctor or health professional for support.
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const mode = ref('signup')

const form = ref({ name: '', email: '', password: '' })
const errors = ref({ email: '' })

const features = [
  { icon: '🐱', text: 'A virtual pet that reacts to your habits' },
  { icon: '🔥', text: 'Daily streaks and XP rewards' },
  { icon: '💬', text: 'AI-powered wellness chat companion' },
  { icon: '🏅', text: 'Badges for every milestone you hit' },
]

const pwStrength = computed(() => {
  const p = form.value.password
  if (!p) return 0
  let s = 0
  if (p.length >= 8)  s += 25
  if (p.length >= 12) s += 25
  if (/[A-Z]/.test(p)) s += 25
  if (/[0-9!@#$]/.test(p)) s += 25
  return s
})
const pwColor = computed(() => {
  if (pwStrength.value <= 25) return '#D94040'
  if (pwStrength.value <= 50) return '#E8A020'
  if (pwStrength.value <= 75) return '#7EC800'
  return '#2D7A3F'
})
const pwLabel = computed(() => {
  if (pwStrength.value <= 25) return 'Weak'
  if (pwStrength.value <= 50) return 'Fair'
  if (pwStrength.value <= 75) return 'Good'
  return 'Strong'
})

function handleSignup() {
  errors.value.email = ''
  if (!form.value.email.includes('@')) {
    errors.value.email = 'Please enter a valid email address'
    return
  }
  // Call useAuth().register(form.value) → redirect on success
  router.push('/onboarding')
}
function handleLogin() {
  // Call useAuth().login(form.value) → redirect on success
  router.push('/home')
}
</script>

<style scoped>
@import './vitapet-theme.css';

.auth-shell {
  display: flex;
  min-height: 100vh;
}

/* ── Left branding panel ─────────────────────────────── */
.auth-left {
  width: 52%;
  background: var(--vp-lime);
  padding: 48px 64px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.auth-left::before {
  content: '';
  position: absolute;
  width: 400px; height: 400px;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
  top: -100px; right: -100px;
}
.auth-left::after {
  content: '';
  position: absolute;
  width: 250px; height: 250px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  bottom: 40px; left: -60px;
}

.auth-brand { display: flex; align-items: center; gap: 10px; position: relative; z-index: 1; }
.brand-egg  { font-size: 32px; }
.brand-name { font-family: var(--font-display); font-size: 24px; font-weight: 900; color: var(--vp-lime-text); }

.auth-hero { flex: 1; display: flex; flex-direction: column; justify-content: center; position: relative; z-index: 1; }
.hero-pet  { font-size: 96px; margin-bottom: 24px; filter: drop-shadow(0 8px 20px rgba(0,0,0,0.1)); }
.hero-headline { color: var(--vp-lime-text); margin-bottom: 20px; }
.hero-body { color: rgba(37,61,0,0.75); font-size: 16px; max-width: 380px; }

.auth-features { display: flex; flex-direction: column; gap: 10px; position: relative; z-index: 1; }
.feature-pill {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 10px 16px; border-radius: 40px;
  background: rgba(255,255,255,0.45);
  font-family: var(--font-display); font-size: 13px; font-weight: 700; color: var(--vp-lime-text);
  width: fit-content;
}
.feature-ico { font-size: 18px; }

/* ── Right form panel ───────────────────────────────── */
.auth-right {
  flex: 1;
  background: var(--vp-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
}

.auth-card {
  width: 100%;
  max-width: 440px;
}

.auth-toggle {
  display: flex;
  gap: 4px;
  background: var(--vp-surface);
  border: 1.5px solid var(--vp-border);
  border-radius: var(--vp-radius-md);
  padding: 4px;
  margin-bottom: 28px;
}
.toggle-btn {
  flex: 1; padding: 9px; border: none; border-radius: var(--vp-radius-sm);
  font-family: var(--font-display); font-size: 14px; font-weight: 800;
  color: var(--vp-muted); background: transparent; cursor: pointer; transition: all 0.15s;
}
.toggle-btn.active { background: var(--vp-lime); color: var(--vp-lime-text); }

.form-title { margin-bottom: 6px; }
.form-sub   { margin-bottom: 28px; }
.form-group { margin-bottom: 18px; }

.field-error { font-size: 12px; color: var(--vp-danger); margin-top: 5px; font-family: var(--font-display); font-weight: 700; }

.password-strength { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
.ps-track { flex: 1; height: 5px; background: var(--vp-border); border-radius: 3px; overflow: hidden; }
.ps-fill  { height: 100%; border-radius: 3px; transition: width 0.3s, background 0.3s; }
.ps-label { font-family: var(--font-display); font-size: 12px; font-weight: 800; width: 44px; }

.cta-btn { margin-top: 8px; }

.form-legal {
  margin-top: 14px;
  font-size: 12px; color: var(--vp-hint); line-height: 1.6; text-align: center;
}
.form-legal a { color: var(--vp-muted); text-decoration: underline; }

.req-hint   { font-weight: 400; font-size: 11px; color: var(--vp-hint); text-transform: none; letter-spacing: 0; }
.forgot-link { display: block; text-align: right; margin-top: 6px; font-size: 12px; color: var(--vp-muted); }
</style>
