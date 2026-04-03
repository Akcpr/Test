<template>
  <AppLayout petMood="good" petName="Sprout" :petLevel="3" :streak="5">
    <div class="chat-page">

      <!-- ── Left: Chat panel ───────────────────────────── -->
      <div class="chat-panel">
        <div class="chat-header">
          <div class="chat-pet-avatar">😸</div>
          <div class="chat-pet-info">
            <div class="chat-pet-name">Sprout</div>
            <div class="chat-status">● Online — ready to chat</div>
          </div>
          <div class="message-limit">
            <div class="limit-val">{{ messagesLeft }}</div>
            <div class="limit-lbl">messages left today</div>
          </div>
        </div>

        <div class="message-limit-bar">
          <div class="limit-track">
            <div class="limit-fill" :style="{ width: (messagesLeft / 20 * 100) + '%' }"></div>
          </div>
        </div>

        <div class="messages-area" ref="messagesEl">
          <div class="message-day-sep">Today</div>
          <div
            v-for="(msg, i) in messages"
            :key="i"
            class="message-row"
            :class="msg.role"
          >
            <div class="msg-avatar" v-if="msg.role === 'pet'">😸</div>
            <div class="message-bubble" :class="msg.role">
              {{ msg.text }}
            </div>
          </div>
          <div class="typing-indicator" v-if="isTyping">
            <div class="msg-avatar">😸</div>
            <div class="typing-dots"><span></span><span></span><span></span></div>
          </div>
        </div>

        <div class="chat-footer">
          <div class="quick-replies" v-if="quickReplies.length">
            <button
              v-for="qr in quickReplies"
              :key="qr"
              class="qr-btn"
              @click="sendQuickReply(qr)"
            >{{ qr }}</button>
          </div>

          <div class="input-row">
            <textarea
              v-model="inputText"
              class="chat-input"
              placeholder="Message Sprout… (type naturally)"
              rows="1"
              @keydown.enter.prevent="sendMessage"
              :disabled="messagesLeft === 0"
            ></textarea>
            <button
              class="send-btn"
              :disabled="!inputText.trim() || messagesLeft === 0"
              @click="sendMessage"
            >→</button>
          </div>
          <p class="crisis-note">
            If you're in crisis: <strong>Lifeline 13 11 14</strong> · <strong>Beyond Blue 1300 22 4636</strong>
          </p>
        </div>
      </div>

      <!-- ── Right: Context panel ──────────────────────── -->
      <div class="context-panel">
        <div class="vp-card context-card">
          <div class="vp-label" style="margin-bottom:14px">Sprout's personality</div>
          <div class="trait" v-for="t in traits" :key="t.label">
            <span class="trait-ico">{{ t.icon }}</span>
            <div>
              <div class="trait-lbl">{{ t.label }}</div>
              <div class="trait-desc">{{ t.desc }}</div>
            </div>
          </div>
        </div>

        <div class="vp-card context-card">
          <div class="vp-label" style="margin-bottom:14px">Today's context</div>
          <div class="context-row">
            <span>Habit tracked</span>
            <span class="vp-pill vp-pill-gray">🚬 Smoking</span>
          </div>
          <div class="context-row">
            <span>Today's energy</span>
            <span class="vp-pill vp-pill-lime">78%</span>
          </div>
          <div class="context-row">
            <span>Current streak</span>
            <span class="vp-pill vp-pill-amber">🔥 5 days</span>
          </div>
          <div class="context-row">
            <span>Last check-in</span>
            <span class="vp-small">Today, 9:00 am</span>
          </div>
        </div>

        <div class="vp-card safe-topics">
          <div class="vp-label" style="margin-bottom:12px">Safe topics</div>
          <div class="safe-topic-chip" v-for="t in safeTopics" :key="t" @click="inputText = t">
            {{ t }}
          </div>
        </div>

        <div class="vp-disclaimer">
          VitaPet cannot provide medical diagnosis or clinical advice.
          Responses are capped at 150 words. API key is never exposed client-side.
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import AppLayout from './AppLayout.vue'

const messagesLeft = ref(14)
const inputText    = ref('')
const isTyping     = ref(false)
const messagesEl   = ref(null)

const crisisKeywords = ['suicide', 'end my life', 'kill myself', 'self harm', 'hurt myself']

const messages = ref([
  { role: 'pet',  text: 'Hey! I\'m Sprout 🐾 How are you feeling today? I\'m here to help with your smoke-free journey!' },
  { role: 'user', text: 'I\'m struggling a bit, I had a craving earlier' },
  { role: 'pet',  text: 'Cravings usually pass in 3–5 minutes. Try taking 5 slow deep breaths or going for a short walk. You\'ve already gone 5 days — that\'s real progress 💪' },
])

const quickReplies = ref([
  'How do I handle cravings?',
  'What\'s helping my energy?',
  'I slipped up today',
])

const traits = [
  { icon: '🤗', label: 'Warm & non-judgmental', desc: 'Never shames or criticises your choices' },
  { icon: '🗣️', label: 'First-person voice',    desc: 'Speaks as Sprout, not as an AI' },
  { icon: '📖', label: 'Plain language',         desc: 'No clinical jargon — always accessible' },
  { icon: '🏥', label: 'Safe messaging',          desc: 'Follows Australian crisis guidelines' },
]

const safeTopics = [
  'How do I manage cravings?',
  'Tips for better sleep',
  'What should I do if I relapse?',
  'How can I improve my mood?',
  'Why is hydration important?',
]

function scrollToBottom() {
  nextTick(() => {
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    }
  })
}

function isCrisis(text) {
  return crisisKeywords.some(k => text.toLowerCase().includes(k))
}

async function sendMessage() {
  const text = inputText.value.trim()
  if (!text || messagesLeft.value === 0) return

  messages.value.push({ role: 'user', text })
  inputText.value = ''
  messagesLeft.value--
  quickReplies.value = []
  scrollToBottom()

  isTyping.value = true
  await new Promise(r => setTimeout(r, 900))
  isTyping.value = false

  if (isCrisis(text)) {
    messages.value.push({
      role: 'pet',
      text: 'I care about you, and I want to make sure you get the right support. Please reach out to Lifeline on 13 11 14 or Beyond Blue on 1300 22 4636. They\'re available 24/7 and are there to help. 💙',
    })
  } else {
    messages.value.push({
      role: 'pet',
      text: 'That\'s worth reflecting on. You\'re doing the hard work just by staying connected to your journey. Every small step matters more than you know 🐾',
    })
  }

  scrollToBottom()
}

function sendQuickReply(text) {
  inputText.value = text
  sendMessage()
}
</script>

<style scoped>
@import './vitapet-theme.css';

.chat-page {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 24px;
  height: calc(100vh - 80px);
}

/* ── Chat panel ──────────────────────────────────────── */
.chat-panel {
  display: flex; flex-direction: column;
  background: var(--vp-card);
  border: 1.5px solid var(--vp-border);
  border-radius: var(--vp-radius-lg);
  overflow: hidden;
}

.chat-header {
  display: flex; align-items: center; gap: 16px;
  padding: 20px 24px;
  border-bottom: 1.5px solid var(--vp-border);
  flex-shrink: 0;
}
.chat-pet-avatar {
  font-size: 40px; line-height: 1;
  width: 52px; height: 52px;
  border-radius: 50%;
  background: var(--vp-thriving-bg);
  border: 2px solid var(--vp-thriving-ring);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.chat-pet-name { font-family: var(--font-display); font-size: 17px; font-weight: 900; color: var(--vp-text); }
.chat-status   { font-size: 12px; color: var(--vp-success); font-weight: 600; margin-top: 2px; }

.message-limit { margin-left: auto; text-align: right; }
.limit-val { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-text); }
.limit-lbl { font-size: 11px; color: var(--vp-hint); }

.message-limit-bar { padding: 0 24px 12px; flex-shrink: 0; }
.limit-track { height: 5px; background: var(--vp-surface); border-radius: 3px; border: 1px solid var(--vp-border); overflow: hidden; }
.limit-fill  { height: 100%; background: var(--vp-lime); border-radius: 3px; transition: width 0.3s; }

.messages-area {
  flex: 1; overflow-y: auto;
  padding: 24px; display: flex; flex-direction: column; gap: 14px;
  scrollbar-width: thin; scrollbar-color: var(--vp-border) transparent;
}

.message-day-sep {
  text-align: center;
  font-family: var(--font-display); font-size: 11px; font-weight: 800;
  color: var(--vp-hint); text-transform: uppercase; letter-spacing: 0.08em;
  padding: 4px 0 8px;
}

.message-row { display: flex; align-items: flex-end; gap: 10px; }
.message-row.user { flex-direction: row-reverse; }
.msg-avatar { font-size: 22px; width: 34px; height: 34px; border-radius: 50%; background: var(--vp-thriving-bg); border: 1.5px solid var(--vp-thriving-ring); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

.message-bubble {
  max-width: 70%; padding: 13px 17px;
  border-radius: 18px;
  font-size: 14px; font-weight: 600; line-height: 1.55;
}
.message-bubble.pet  { background: var(--vp-surface); border: 1.5px solid var(--vp-border); color: var(--vp-text); border-bottom-left-radius: 4px; }
.message-bubble.user { background: var(--vp-lime); color: var(--vp-lime-text); border-bottom-right-radius: 4px; font-weight: 700; }

.typing-indicator { display: flex; align-items: center; gap: 10px; }
.typing-dots { display: flex; gap: 5px; padding: 14px 17px; background: var(--vp-surface); border-radius: 18px; border-bottom-left-radius: 4px; border: 1.5px solid var(--vp-border); }
.typing-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--vp-hint); animation: dot-bounce 1.2s ease-in-out infinite; }
.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }
@keyframes dot-bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }

.chat-footer {
  border-top: 1.5px solid var(--vp-border);
  padding: 16px 24px 14px;
  flex-shrink: 0;
}
.quick-replies { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.qr-btn {
  padding: 7px 14px; border-radius: 20px;
  border: 1.5px solid var(--vp-border); background: var(--vp-surface);
  font-family: var(--font-display); font-size: 12px; font-weight: 700;
  color: var(--vp-text); cursor: pointer; transition: all 0.12s;
}
.qr-btn:hover { border-color: var(--vp-lime); background: var(--vp-lime-light); color: var(--vp-lime-text); }

.input-row { display: flex; gap: 10px; align-items: flex-end; }
.chat-input {
  flex: 1; padding: 12px 16px;
  border: 2px solid var(--vp-border); border-radius: 14px;
  font-family: var(--font-body); font-size: 14px; font-weight: 600;
  color: var(--vp-text); background: var(--vp-surface);
  resize: none; outline: none; min-height: 46px; transition: border 0.15s;
}
.chat-input:focus { border-color: var(--vp-lime); }
.chat-input::placeholder { color: var(--vp-hint); font-weight: 400; }
.chat-input:disabled { opacity: 0.5; }

.send-btn {
  width: 46px; height: 46px; border-radius: 12px;
  background: var(--vp-lime); border: none;
  font-size: 20px; font-weight: 900; color: var(--vp-lime-text);
  cursor: pointer; transition: all 0.12s; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.send-btn:hover:not(:disabled) { background: var(--vp-lime-hover); transform: scale(1.05); }
.send-btn:disabled { opacity: 0.35; pointer-events: none; }

.crisis-note { margin-top: 10px; font-size: 11px; color: var(--vp-hint); line-height: 1.5; }

/* ── Context panel ───────────────────────────────────── */
.context-panel { display: flex; flex-direction: column; gap: 14px; overflow-y: auto; }
.context-card  { padding: 18px; }
.trait { display: flex; gap: 12px; margin-bottom: 12px; }
.trait:last-child { margin-bottom: 0; }
.trait-ico  { font-size: 20px; flex-shrink: 0; }
.trait-lbl  { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-text); }
.trait-desc { font-size: 12px; color: var(--vp-muted); margin-top: 2px; }

.context-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--vp-border); font-size: 13px; color: var(--vp-muted); }
.context-row:last-child { border-bottom: none; }

.safe-topics { padding: 18px; }
.safe-topic-chip {
  display: inline-block; padding: 6px 12px; margin: 4px 4px 4px 0;
  border: 1.5px solid var(--vp-border); border-radius: 20px;
  font-size: 12px; color: var(--vp-muted); cursor: pointer; transition: all 0.12s;
}
.safe-topic-chip:hover { border-color: var(--vp-lime); background: var(--vp-lime-light); color: var(--vp-lime-text); }
</style>
