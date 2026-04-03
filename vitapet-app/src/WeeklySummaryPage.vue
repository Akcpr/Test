<template>
  <AppLayout petMood="good" petName="Sprout" :petLevel="3" :streak="5">
    <div class="weekly-page">

      <div class="page-header">
        <div>
          <h1 class="vp-h2">Weekly summary</h1>
          <p class="vp-body">Mon 17 Mar – Sun 23 Mar · Based on {{ completedDays }} of 7 days</p>
        </div>
        <div class="header-actions">
          <button class="vp-btn vp-btn-ghost vp-btn-sm">← Previous week</button>
          <button class="vp-btn vp-btn-ghost vp-btn-sm" disabled>Next week →</button>
        </div>
      </div>

      <!-- ── Stat summary row ───────────────────────────── -->
      <div class="summary-chips">
        <div class="summary-chip" v-for="s in summaryStats" :key="s.label" :class="s.variant">
          <span class="chip-ico">{{ s.icon }}</span>
          <div>
            <div class="chip-val">{{ s.value }}</div>
            <div class="chip-lbl">{{ s.label }}</div>
          </div>
        </div>
      </div>

      <!-- ── Main grid ─────────────────────────────────── -->
      <div class="weekly-grid">

        <!-- Chart card -->
        <div class="vp-card chart-card">
          <div class="card-head">
            <span class="vp-label">Daily overall score</span>
            <div class="chart-legend">
              <span class="legend-dot best"></span><span class="vp-small">Best day</span>
              <span class="legend-dot normal" style="margin-left:12px"></span><span class="vp-small">Logged</span>
              <span class="legend-dot missed" style="margin-left:12px"></span><span class="vp-small">Not logged</span>
            </div>
          </div>
          <div class="chart-area">
            <div class="y-labels">
              <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
            </div>
            <div class="bars-area">
              <div class="grid-lines">
                <div class="grid-line" v-for="i in 4" :key="i"></div>
              </div>
              <div class="bars-row">
                <div class="bar-col" v-for="d in weekData" :key="d.label">
                  <div class="bar-tooltip" v-if="d.score">{{ d.score }}%</div>
                  <div
                    class="bar"
                    :class="{ best: d.best, missed: !d.score }"
                    :style="{ height: d.score ? d.score * 0.82 + 'px' : '6px' }"
                  ></div>
                  <span class="bar-label" :class="{ best: d.best }">{{ d.label }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Best day highlight -->
        <div class="vp-card best-day-card">
          <div class="vp-label" style="margin-bottom:12px">Best day this week</div>
          <div class="best-day-hero">
            <span class="best-star">⭐</span>
            <div>
              <div class="best-day-name">Tuesday</div>
              <div class="best-day-score">90% overall</div>
            </div>
          </div>
          <div class="vp-divider"></div>
          <div class="best-day-reasons">
            <div class="reason-item" v-for="r in bestDayReasons" :key="r">
              <span class="reason-ico">✓</span>
              <span>{{ r }}</span>
            </div>
          </div>
        </div>

      </div>

      <!-- ── Category averages ─────────────────────────── -->
      <div class="vp-card averages-card">
        <div class="card-head">
          <span class="vp-label">Category averages — {{ completedDays }}-day results</span>
          <span class="vp-pill vp-pill-gray">{{ completedDays }} of 7 days completed</span>
        </div>
        <div class="averages-grid">
          <div class="avg-item" v-for="a in categoryAverages" :key="a.cat">
            <div class="avg-header">
              <span class="avg-ico">{{ a.icon }}</span>
              <span class="avg-cat">{{ a.cat }}</span>
              <span class="avg-pct" :style="{ color: a.color }">{{ a.avg }}%</span>
            </div>
            <div class="vp-progress-track">
              <div class="vp-progress-fill" :style="{ width: a.avg + '%', background: a.color }"></div>
            </div>
            <div class="avg-trend" :class="a.trend">{{ a.trendText }}</div>
          </div>
        </div>
        <div style="margin-top:16px;padding:12px 16px;border-radius:10px;background:var(--vp-surface);border:1.5px solid var(--vp-border)">
          <p class="vp-small">Summary based on <strong>{{ completedDays }} of 7 days</strong> logged this week. Check in more often for a more complete picture!</p>
        </div>
      </div>

      <!-- ── Pet mood journey ───────────────────────────── -->
      <div class="vp-card mood-journey">
        <div class="vp-label" style="margin-bottom:16px">Sprout's mood this week</div>
        <div class="mood-timeline">
          <div class="mood-step" v-for="d in moodTimeline" :key="d.label">
            <div class="mood-pet-ico" :class="d.mood">{{ d.emoji }}</div>
            <span class="mood-day">{{ d.label }}</span>
          </div>
        </div>
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from './AppLayout.vue'

const completedDays = 4

const summaryStats = [
  { icon: '📅', value: '4/7',   label: 'Days logged',    variant: 'neutral' },
  { icon: '⭐', value: '76%',   label: 'Avg overall',     variant: 'good' },
  { icon: '🚬', value: '85%',   label: 'Smoke-free days', variant: 'good' },
  { icon: '🔥', value: '5 days', label: 'Streak going in', variant: 'amber' },
]

const weekData = [
  { label: 'Mon', score: 70,  best: false },
  { label: 'Tue', score: 90,  best: true  },
  { label: 'Wed', score: 50,  best: false },
  { label: 'Thu', score: 80,  best: false },
  { label: 'Fri', score: 0,   best: false },
  { label: 'Sat', score: 0,   best: false },
  { label: 'Sun', score: 0,   best: false },
]

const bestDayReasons = ['No cigarettes all day', '8 hours of quality sleep', 'Morning workout completed', 'Great mood throughout']

const categoryAverages = [
  { icon: '🚬', cat: 'Smoking',    avg: 85, color: '#2D7A3F', trend: 'up',   trendText: '↑ Up 10% vs last week' },
  { icon: '😴', cat: 'Sleep',      avg: 74, color: '#2D7A3F', trend: 'up',   trendText: '↑ Up 5% vs last week' },
  { icon: '💪', cat: 'Exercise',   avg: 50, color: '#B87000', trend: 'same', trendText: '→ Similar to last week' },
  { icon: '😊', cat: 'Mood',       avg: 72, color: '#2D7A3F', trend: 'up',   trendText: '↑ Up 8% vs last week' },
  { icon: '💧', cat: 'Hydration',  avg: 65, color: '#B87000', trend: 'down', trendText: '↓ Down 5% vs last week' },
]

const moodTimeline = [
  { label: 'Mon', mood: 'good',     emoji: '🐱' },
  { label: 'Tue', mood: 'thriving', emoji: '😸' },
  { label: 'Wed', mood: 'neutral',  emoji: '😺' },
  { label: 'Thu', mood: 'good',     emoji: '🐱' },
  { label: 'Fri', mood: 'missed',   emoji: '—'  },
  { label: 'Sat', mood: 'missed',   emoji: '—'  },
  { label: 'Sun', mood: 'missed',   emoji: '—'  },
]
</script>

<style scoped>
@import './vitapet-theme.css';

.weekly-page { display: flex; flex-direction: column; gap: 24px; }

.page-header { display: flex; align-items: center; justify-content: space-between; }
.header-actions { display: flex; gap: 10px; }

/* ── Summary chips ───────────────────────────────────── */
.summary-chips { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.summary-chip {
  display: flex; align-items: center; gap: 14px;
  padding: 18px 20px;
  background: var(--vp-card); border: 1.5px solid var(--vp-border);
  border-radius: var(--vp-radius-lg); box-shadow: var(--vp-shadow-sm);
}
.summary-chip.good   { border-color: var(--vp-success); background: var(--vp-success-bg); }
.summary-chip.amber  { border-color: rgba(232,160,32,0.4); background: var(--vp-warning-bg); }
.chip-ico { font-size: 26px; }
.chip-val { font-family: var(--font-display); font-size: 22px; font-weight: 900; color: var(--vp-text); }
.chip-lbl { font-size: 12px; color: var(--vp-muted); margin-top: 2px; }

/* ── Main grid ───────────────────────────────────────── */
.weekly-grid {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 20px;
  align-items: start;
}

/* ── Chart card ──────────────────────────────────────── */
.chart-card  { padding: 24px; }
.card-head   { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.chart-legend { display: flex; align-items: center; gap: 6px; }
.legend-dot  { width: 10px; height: 10px; border-radius: 50%; }
.legend-dot.best   { background: var(--vp-lime); border: 2px solid var(--vp-lime-hover); }
.legend-dot.normal { background: var(--vp-lime-light); border: 1.5px solid rgba(192,241,53,0.5); }
.legend-dot.missed { background: var(--vp-surface); border: 1.5px dashed var(--vp-border); }

.chart-area { display: flex; gap: 10px; height: 150px; }
.y-labels {
  display: flex; flex-direction: column; justify-content: space-between;
  padding-bottom: 28px;
  font-size: 11px; color: var(--vp-hint); text-align: right; width: 32px;
}
.bars-area  { flex: 1; position: relative; }
.grid-lines { position: absolute; inset: 0; padding-bottom: 28px; display: flex; flex-direction: column; justify-content: space-between; pointer-events: none; }
.grid-line  { height: 1px; background: var(--vp-border); width: 100%; }
.bars-row   { position: absolute; inset: 0; display: flex; gap: 8px; align-items: flex-end; padding-bottom: 28px; }

.bar-col    { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px; position: relative; }
.bar-col:hover .bar-tooltip { opacity: 1; }
.bar-tooltip {
  position: absolute; top: -28px;
  font-family: var(--font-display); font-size: 11px; font-weight: 800; color: var(--vp-lime-text);
  background: var(--vp-lime); padding: 3px 7px; border-radius: 6px;
  opacity: 0; transition: opacity 0.15s; white-space: nowrap; pointer-events: none;
}
.bar {
  width: 100%; min-height: 4px; border-radius: 6px 6px 0 0;
  background: var(--vp-lime-light); border: 1.5px solid rgba(192,241,53,0.4);
  transition: height 0.4s ease;
}
.bar.best   { background: var(--vp-lime); border-color: var(--vp-lime-hover); }
.bar.missed { background: var(--vp-surface); border: 1.5px dashed var(--vp-border); border-bottom: none; }
.bar-label  {
  font-family: var(--font-display); font-size: 11px; font-weight: 800;
  color: var(--vp-hint); text-transform: uppercase;
  position: absolute; bottom: 0;
}
.bar-label.best { color: var(--vp-lime-text); }

/* ── Best day card ───────────────────────────────────── */
.best-day-card  { padding: 20px; }
.best-day-hero  { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
.best-star      { font-size: 36px; }
.best-day-name  { font-family: var(--font-display); font-size: 20px; font-weight: 900; color: var(--vp-text); }
.best-day-score { font-size: 14px; color: var(--vp-success); font-weight: 600; margin-top: 3px; }
.best-day-reasons { display: flex; flex-direction: column; gap: 8px; }
.reason-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--vp-muted); }
.reason-ico  { width: 20px; height: 20px; border-radius: 50%; background: var(--vp-lime-light); color: var(--vp-lime-text); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 900; flex-shrink: 0; }

/* ── Averages ────────────────────────────────────────── */
.averages-card { padding: 24px; }
.averages-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-top: 20px; }
.avg-item  { display: flex; flex-direction: column; gap: 8px; }
.avg-header{ display: flex; align-items: center; gap: 8px; margin-bottom: 2px; }
.avg-ico   { font-size: 18px; }
.avg-cat   { font-family: var(--font-display); font-size: 13px; font-weight: 800; color: var(--vp-text); flex: 1; }
.avg-pct   { font-family: var(--font-display); font-size: 14px; font-weight: 900; }
.avg-trend { font-size: 11px; }
.avg-trend.up   { color: var(--vp-success); }
.avg-trend.down { color: var(--vp-danger); }
.avg-trend.same { color: var(--vp-muted); }

/* ── Mood journey ────────────────────────────────────── */
.mood-journey { padding: 24px; }
.mood-timeline { display: flex; gap: 0; }
.mood-step { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; position: relative; }
.mood-step:not(:last-child)::after { content: ''; position: absolute; top: 22px; left: 60%; width: 80%; height: 2px; background: var(--vp-border); }
.mood-pet-ico {
  font-size: 32px; line-height: 1;
  width: 52px; height: 52px; border-radius: 50%;
  border: 2.5px solid var(--vp-border);
  display: flex; align-items: center; justify-content: center;
  background: var(--vp-surface);
  position: relative; z-index: 1;
  transition: background 0.3s;
}
.mood-pet-ico.thriving { background: var(--vp-thriving-bg); border-color: var(--vp-thriving-ring); }
.mood-pet-ico.good     { background: var(--vp-good-bg);     border-color: var(--vp-good-ring); }
.mood-pet-ico.neutral  { background: var(--vp-neutral-bg);  border-color: var(--vp-neutral-ring); }
.mood-pet-ico.healing  { background: var(--vp-healing-bg);  border-color: var(--vp-healing-ring); }
.mood-pet-ico.sick     { background: var(--vp-sick-bg);     border-color: var(--vp-sick-ring); }
.mood-pet-ico.missed   { opacity: 0.3; font-size: 16px; }
.mood-day { font-family: var(--font-display); font-size: 12px; font-weight: 800; color: var(--vp-hint); text-transform: uppercase; }
</style>
