<template>
  <div class="bg-mesh" style="font-family:'Be Vietnam Pro',sans-serif;color:#1a2422;overflow-x:hidden">

    <!-- ═══════════ NAVBAR ═══════════ -->
    <nav style="background:rgba(244,250,247,0.85);backdrop-filter:blur(16px);border-bottom:1px solid rgba(0,108,83,0.08)" class="sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div style="width:32px;height:32px;background:linear-gradient(135deg,#006c53,#00956f);border-radius:10px;display:flex;align-items:center;justify-content:center">
            <span class="material-symbols-outlined ms-filled" style="font-size:18px;color:white">cruelty_free</span>
          </div>
          <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:900;color:#006c53;letter-spacing:-0.02em">VitaPet</span>
        </div>
        <div class="hidden md:flex items-center gap-8">
          <a href="#features" class="nav-link" @click.prevent="scrollTo('features')">Features</a>
          <a href="#how-it-works" class="nav-link" @click.prevent="scrollTo('how-it-works')">How it works</a>
          <a href="#" class="nav-link">Support</a>
        </div>
        <div class="flex items-center gap-3">
          <button @click="activeTab = 'login'; scrollToAuth()"
            class="hidden md:block px-5 py-2.5 rounded-full text-sm font-bold"
            style="color:#006c53;border:1px solid rgba(0,108,83,0.2);background:transparent;transition:all 0.2s;cursor:pointer"
            @mouseover="e => e.currentTarget.style.background='rgba(142,239,204,0.3)'"
            @mouseout="e => e.currentTarget.style.background='transparent'">
            Log in
          </button>
          <button @click="activeTab = 'signup'; scrollToAuth()"
            class="gradient-btn px-5 py-2.5 rounded-full text-sm font-bold text-white flex items-center gap-1.5">
            Get started
            <span class="material-symbols-outlined" style="font-size:16px">arrow_forward</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- ═══════════ HERO ═══════════ -->
    <section class="max-w-7xl mx-auto px-6 pt-16 pb-24">
      <div class="flex flex-col lg:flex-row items-center gap-16 lg:gap-12">

        <!-- LEFT: Content + Auth Card -->
        <div class="flex-1 space-y-8 lg:max-w-[540px]">

          <div class="stagger-1">
            <div class="pill-tag mb-6">
              <span class="material-symbols-outlined ms-filled" style="font-size:14px;color:#006c53">auto_awesome</span>
              Habit tracking, reimagined
            </div>
            <h1 style="font-size:clamp(2.4rem,5vw,3.6rem);font-weight:900;line-height:1.08;letter-spacing:-0.03em;color:#1a2422;font-family:'Plus Jakarta Sans',sans-serif">
              Your virtual friend<br>that
              <span class="gradient-text"> grows </span>
              with you.
            </h1>
          </div>

          <p class="stagger-2" style="font-size:16px;color:#4d5856;line-height:1.7;max-width:28rem">
            Nurture healthy habits through daily check-ins and watch your companion evolve. Science-backed motivation wrapped in a pet you'll actually care about.
          </p>

          <!-- Auth Card -->
          <div ref="authCard" class="stagger-4"
            style="background:white;border-radius:24px;padding:32px;box-shadow:0 8px 40px rgba(0,108,83,0.1),0 1px 4px rgba(0,0,0,0.04);border:1px solid rgba(0,108,83,0.08);position:relative;overflow:hidden">
            <div style="position:absolute;top:-40px;right:-40px;width:120px;height:120px;background:radial-gradient(circle,rgba(142,239,204,0.3),transparent 70%);border-radius:50%"></div>
            <div style="position:absolute;bottom:-30px;left:-30px;width:80px;height:80px;background:radial-gradient(circle,rgba(186,234,255,0.4),transparent 70%);border-radius:50%"></div>

            <!-- Tab switcher -->
            <div style="background:#eef6f2;border-radius:12px;padding:4px;display:flex;gap:4px;margin-bottom:24px;position:relative;z-index:1">
              <button @click="activeTab = 'login'"
                :style="activeTab === 'login'
                  ? 'flex:1;padding:10px;border-radius:9px;font-family:Plus Jakarta Sans,sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s;background:white;color:#006c53;box-shadow:0 2px 8px rgba(0,0,0,0.08);border:none'
                  : 'flex:1;padding:10px;border-radius:9px;font-family:Plus Jakarta Sans,sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s;background:transparent;color:#6e7977;border:none'">
                Log in
              </button>
              <button @click="activeTab = 'signup'"
                :style="activeTab === 'signup'
                  ? 'flex:1;padding:10px;border-radius:9px;font-family:Plus Jakarta Sans,sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s;background:white;color:#006c53;box-shadow:0 2px 8px rgba(0,0,0,0.08);border:none'
                  : 'flex:1;padding:10px;border-radius:9px;font-family:Plus Jakarta Sans,sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s;background:transparent;color:#6e7977;border:none'">
                Create account
              </button>
            </div>

            <!-- Login form -->
            <div v-if="activeTab === 'login'" style="position:relative;z-index:1">
              <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:20px">
                <div>
                  <label class="field-label">Email address</label>
                  <input v-model="form.email" class="input-field" type="email" placeholder="buddy@vitapet.com">
                </div>
                <div>
                  <label class="field-label">Password</label>
                  <input v-model="form.password" class="input-field" type="password" placeholder="••••••••">
                </div>
              </div>
              <button @click="handleLogin"
                class="gradient-btn w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                Login to my sanctuary
                <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>
              </button>
              <div style="text-align:center;margin-top:16px">
                <a href="#" style="font-size:12px;color:#6e7977;font-weight:500;text-decoration:underline;text-underline-offset:3px">Forgot your password?</a>
              </div>
            </div>

            <!-- Signup form -->
            <div v-else style="position:relative;z-index:1">
              <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:20px">
                <div>
                  <label class="field-label">Full name</label>
                  <input v-model="form.name" class="input-field" type="text" placeholder="Your name">
                </div>
                <div>
                  <label class="field-label">Email address</label>
                  <input v-model="form.email" class="input-field" type="email" placeholder="buddy@vitapet.com">
                </div>
                <div>
                  <label class="field-label">Password (8+ characters)</label>
                  <input v-model="form.password" class="input-field" type="password" placeholder="••••••••">
                </div>
              </div>
              <button @click="handleSignup"
                class="gradient-btn w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2"
                style="font-family:'Plus Jakarta Sans',sans-serif">
                Hatch my pet 🥚
                <span class="material-symbols-outlined ms-filled" style="font-size:18px">cruelty_free</span>
              </button>
              <p style="font-size:11px;color:#8ca5a0;text-align:center;margin-top:12px;line-height:1.5">
                By signing up you agree to our Terms &amp; Privacy Policy
              </p>
            </div>
          </div>

        </div>

        <!-- RIGHT: Pet Illustration -->
        <div class="flex-1 flex justify-center items-center relative stagger-5" style="min-height:520px">

          <!-- Ambient rings -->
          <div class="hero-ring hero-ring-outer" style="width:480px;height:480px;top:50%;left:50%;transform:translate(-50%,-50%);border-color:rgba(0,108,83,0.06)"></div>
          <div class="hero-ring hero-ring-inner" style="width:380px;height:380px;top:50%;left:50%;transform:translate(-50%,-50%);border-color:rgba(0,108,83,0.1)"></div>

          <!-- Glow blob -->
          <div style="position:absolute;width:320px;height:320px;background:radial-gradient(circle,rgba(142,239,204,0.35),rgba(186,234,255,0.2),transparent 70%);border-radius:50%;top:50%;left:50%;transform:translate(-50%,-50%);filter:blur(20px)"></div>

          <!-- Main pet card -->
          <div class="app-preview animate-float-slow" style="width:280px;height:320px;position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center">
            <div style="font-size:100px;line-height:1;filter:drop-shadow(0 12px 24px rgba(0,0,0,0.15));margin-bottom:16px" class="animate-bounce-soft">🐱</div>
            <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:800;color:#005340;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px">
              ✦ Sprout · Level 3 ✦
            </div>
            <div style="background:rgba(0,108,83,0.08);border-radius:10px;padding:8px 16px;font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:600;color:#005340;max-width:200px;text-align:center">
              You're doing amazing today! ⭐
            </div>
            <div style="margin-top:16px;width:200px">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px">
                <span style="font-size:10px;font-weight:700;color:#6e7977;font-family:'Plus Jakarta Sans',sans-serif">XP to next level</span>
                <span style="font-size:10px;font-weight:800;color:#006c53;font-family:'Plus Jakarta Sans',sans-serif">120/200</span>
              </div>
              <div style="height:6px;background:rgba(0,108,83,0.12);border-radius:3px;overflow:hidden">
                <div style="width:60%;height:100%;background:linear-gradient(90deg,#006c53,#00956f);border-radius:3px"></div>
              </div>
            </div>
          </div>

          <!-- Floating stat: Streak -->
          <div class="stat-float animate-float-med" style="position:absolute;top:30px;right:-10px;z-index:3;animation-delay:0.5s">
            <div style="width:40px;height:40px;background:linear-gradient(135deg,#fed9b8,#f5c4b3);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px">🔥</div>
            <div>
              <p style="font-size:10px;font-weight:800;color:#8ca5a0;font-family:'Plus Jakarta Sans',sans-serif;text-transform:uppercase;letter-spacing:0.05em">Streak</p>
              <p style="font-size:16px;font-weight:900;color:#1a2422;font-family:'Plus Jakarta Sans',sans-serif">14 days</p>
            </div>
          </div>

          <!-- Floating stat: Energy -->
          <div class="stat-float" style="position:absolute;bottom:40px;right:-20px;z-index:3;animation:float-med 5s 1s ease-in-out infinite">
            <div style="width:40px;height:40px;background:linear-gradient(135deg,#8eefcc,#5dcaa5);border-radius:12px;display:flex;align-items:center;justify-content:center">
              <span class="material-symbols-outlined ms-filled" style="font-size:20px;color:#005340">favorite</span>
            </div>
            <div>
              <p style="font-size:10px;font-weight:800;color:#8ca5a0;font-family:'Plus Jakarta Sans',sans-serif;text-transform:uppercase;letter-spacing:0.05em">Energy</p>
              <p style="font-size:16px;font-weight:900;color:#1a2422;font-family:'Plus Jakarta Sans',sans-serif">Thriving!</p>
            </div>
          </div>

          <!-- Floating stat: Badges -->
          <div class="stat-float" style="position:absolute;top:60px;left:-20px;z-index:3;animation:float-med 4.5s 0.3s ease-in-out infinite">
            <div style="width:40px;height:40px;background:linear-gradient(135deg,#baeaff,#97defc);border-radius:12px;display:flex;align-items:center;justify-content:center">
              <span class="material-symbols-outlined ms-filled" style="font-size:20px;color:#004558">military_tech</span>
            </div>
            <div>
              <p style="font-size:10px;font-weight:800;color:#8ca5a0;font-family:'Plus Jakarta Sans',sans-serif;text-transform:uppercase;letter-spacing:0.05em">Badges</p>
              <p style="font-size:16px;font-weight:900;color:#1a2422;font-family:'Plus Jakarta Sans',sans-serif">7 earned</p>
            </div>
          </div>

          <!-- Floating XP award -->
          <div style="position:absolute;bottom:80px;left:-30px;z-index:3;background:linear-gradient(135deg,#006c53,#00956f);border-radius:14px;padding:10px 14px;box-shadow:0 8px 24px rgba(0,108,83,0.3);animation:float-med 3.8s 0.8s ease-in-out infinite">
            <p style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:900;color:white">+30 XP earned! ⭐</p>
            <p style="font-family:'Be Vietnam Pro',sans-serif;font-size:10px;color:rgba(255,255,255,0.75);margin-top:1px">Daily check-in complete</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ BRAND STRIP ═══════════ -->
    <div style="background:linear-gradient(135deg,#006c53,#00956f);padding:20px 0;overflow:hidden">
      <div style="display:flex;gap:48px;align-items:center;justify-content:center;flex-wrap:wrap;max-width:1200px;margin:0 auto;padding:0 24px">
        <template v-for="(item, i) in brandItems" :key="item">
          <div style="display:flex;align-items:center;gap:8px;color:rgba(255,255,255,0.9)">
            <span class="material-symbols-outlined ms-filled" style="font-size:20px;color:#8eefcc">check_circle</span>
            <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:700">{{ item }}</span>
          </div>
          <div v-if="i < brandItems.length - 1" style="width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,0.3)"></div>
        </template>
      </div>
    </div>

    <!-- ═══════════ FEATURES ═══════════ -->
    <section id="features" ref="featuresSection" class="scroll-section max-w-7xl mx-auto px-6 py-24">
      <div style="text-align:center;margin-bottom:56px">
        <div class="pill-tag" style="margin:0 auto 16px">
          <span class="material-symbols-outlined ms-filled" style="font-size:14px;color:#006c53">widgets</span>
          Everything you need
        </div>
        <h2 style="font-size:clamp(1.8rem,3.5vw,2.8rem);font-weight:900;color:#1a2422;letter-spacing:-0.025em;line-height:1.1;font-family:'Plus Jakarta Sans',sans-serif">
          Built around <span class="gradient-text">your journey</span>
        </h2>
        <p style="font-size:16px;color:#4d5856;margin-top:12px;max-width:480px;margin-left:auto;margin-right:auto;line-height:1.7">
          Every feature is designed to keep you motivated — without pressure, shame, or clinical coldness.
        </p>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px">

        <div class="feature-card card-shadow">
          <div style="width:52px;height:52px;background:linear-gradient(135deg,#8eefcc,#5dcaa5);border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:20px">
            <span class="material-symbols-outlined ms-filled" style="font-size:26px;color:#005340">cruelty_free</span>
          </div>
          <h3 style="font-size:18px;font-weight:800;color:#1a2422;margin-bottom:10px;font-family:'Plus Jakarta Sans',sans-serif">Living virtual pet</h3>
          <p style="font-size:14px;color:#4d5856;line-height:1.7">Your pet's mood, appearance and environment all reflect your real daily habits. See your choices come alive.</p>
          <div style="margin-top:16px;display:flex;align-items:center;gap:6px">
            <span style="font-size:20px">🐱</span><span style="font-size:20px">🐣</span><span style="font-size:20px">🐉</span>
            <span style="font-size:12px;color:#6e7977;font-weight:600;margin-left:4px">Evolves with you</span>
          </div>
        </div>

        <div class="feature-card card-shadow">
          <div style="width:52px;height:52px;background:linear-gradient(135deg,#baeaff,#97defc);border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:20px">
            <span class="material-symbols-outlined ms-filled" style="font-size:26px;color:#004558">chat_bubble</span>
          </div>
          <h3 style="font-size:18px;font-weight:800;color:#1a2422;margin-bottom:10px;font-family:'Plus Jakarta Sans',sans-serif">AI pet companion</h3>
          <p style="font-size:14px;color:#4d5856;line-height:1.7">Chat naturally with your pet. Get personalised, warm guidance — never clinical, never judgmental. 20 messages daily.</p>
          <div style="margin-top:16px;background:#eef6f2;border-radius:10px;padding:10px 12px;font-size:12px;color:#005340;font-weight:600;font-style:italic">
            "You're doing the hard work just by showing up 🐾"
          </div>
        </div>

        <div class="feature-card card-shadow">
          <div style="width:52px;height:52px;background:linear-gradient(135deg,#fed9b8,#efcbab);border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:20px">
            <span class="material-symbols-outlined ms-filled" style="font-size:26px;color:#503921">local_fire_department</span>
          </div>
          <h3 style="font-size:18px;font-weight:800;color:#1a2422;margin-bottom:10px;font-family:'Plus Jakarta Sans',sans-serif">Streaks &amp; XP system</h3>
          <p style="font-size:14px;color:#4d5856;line-height:1.7">Earn XP, level up, unlock badges. One streak shield per week keeps you going without punishing real life.</p>
          <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
            <span style="background:rgba(245,196,60,0.15);color:#a37d00;border-radius:6px;padding:3px 8px;font-size:11px;font-weight:700">🔥 Streak</span>
            <span style="background:rgba(0,108,83,0.1);color:#005340;border-radius:6px;padding:3px 8px;font-size:11px;font-weight:700">⭐ XP</span>
            <span style="background:rgba(14,103,129,0.1);color:#004558;border-radius:6px;padding:3px 8px;font-size:11px;font-weight:700">🏅 Badges</span>
          </div>
        </div>

        <div class="feature-card card-shadow">
          <div style="width:52px;height:52px;background:linear-gradient(135deg,rgba(142,239,204,0.5),rgba(186,234,255,0.5));border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:20px">
            <span class="material-symbols-outlined ms-filled" style="font-size:26px;color:#006c53">calendar_month</span>
          </div>
          <h3 style="font-size:18px;font-weight:800;color:#1a2422;margin-bottom:10px;font-family:'Plus Jakarta Sans',sans-serif">60-second check-ins</h3>
          <p style="font-size:14px;color:#4d5856;line-height:1.7">5 quick questions every day. Auto-saved if you leave. Your pet reacts live as you answer — it's actually fun.</p>
          <div style="margin-top:16px;display:flex;gap:6px;align-items:center">
            <div style="flex:1;height:5px;background:linear-gradient(90deg,#006c53,#00956f);border-radius:3px"></div>
            <div style="flex:1;height:5px;background:linear-gradient(90deg,#006c53,#00956f);border-radius:3px"></div>
            <div style="flex:1;height:5px;background:linear-gradient(90deg,#006c53,#00956f);border-radius:3px"></div>
            <div style="flex:1;height:5px;background:#eef6f2;border-radius:3px;border:1px solid rgba(0,108,83,0.1)"></div>
            <div style="flex:1;height:5px;background:#eef6f2;border-radius:3px;border:1px solid rgba(0,108,83,0.1)"></div>
            <span style="font-size:11px;color:#6e7977;font-weight:700;margin-left:4px">3/5</span>
          </div>
        </div>

        <div class="feature-card card-shadow">
          <div style="width:52px;height:52px;background:linear-gradient(135deg,rgba(212,83,126,0.15),rgba(237,147,177,0.15));border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:20px">
            <span class="material-symbols-outlined ms-filled" style="font-size:26px;color:#993556">monitoring</span>
          </div>
          <h3 style="font-size:18px;font-weight:800;color:#1a2422;margin-bottom:10px;font-family:'Plus Jakarta Sans',sans-serif">Weekly summaries</h3>
          <p style="font-size:14px;color:#4d5856;line-height:1.7">Every Monday a fresh summary lands. Your best day gets highlighted. Patterns emerge. No shame, just insight.</p>
          <div style="margin-top:16px;display:flex;gap:4px;align-items:flex-end;height:36px">
            <div style="flex:1;height:50%;background:rgba(0,108,83,0.25);border-radius:3px 3px 0 0"></div>
            <div style="flex:1;height:90%;background:#006c53;border-radius:3px 3px 0 0"></div>
            <div style="flex:1;height:40%;background:rgba(0,108,83,0.25);border-radius:3px 3px 0 0"></div>
            <div style="flex:1;height:70%;background:rgba(0,108,83,0.35);border-radius:3px 3px 0 0"></div>
            <div style="flex:1;height:6px;background:#eef6f2;border:1px dashed rgba(0,108,83,0.2);border-radius:3px 3px 0 0"></div>
            <div style="flex:1;height:6px;background:#eef6f2;border:1px dashed rgba(0,108,83,0.2);border-radius:3px 3px 0 0"></div>
            <div style="flex:1;height:6px;background:#eef6f2;border:1px dashed rgba(0,108,83,0.2);border-radius:3px 3px 0 0"></div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════════ HOW IT WORKS ═══════════ -->
    <section id="how-it-works" ref="howItWorksSection" class="scroll-section py-24" style="background:white;border-top:1px solid rgba(0,108,83,0.06);border-bottom:1px solid rgba(0,108,83,0.06)">
      <div class="max-w-7xl mx-auto px-6">
        <div style="text-align:center;margin-bottom:56px">
          <div class="pill-tag" style="margin:0 auto 16px">
            <span class="material-symbols-outlined ms-filled" style="font-size:14px;color:#006c53">route</span>
            Simple to start
          </div>
          <h2 style="font-size:clamp(1.8rem,3.5vw,2.8rem);font-weight:900;color:#1a2422;letter-spacing:-0.025em;font-family:'Plus Jakarta Sans',sans-serif">
            Up and running in <span class="gradient-text">3 minutes</span>
          </h2>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0">
          <div v-for="step in steps" :key="step.num" style="text-align:center;padding:0 20px;position:relative;z-index:1">
            <div :style="`width:64px;height:64px;border-radius:50%;background:${step.bg};display:flex;align-items:center;justify-content:center;margin:0 auto 20px;box-shadow:${step.shadow}`">
              <span style="font-size:28px">{{ step.icon }}</span>
            </div>
            <div style="display:inline-block;background:rgba(0,108,83,0.08);color:#006c53;font-family:'Plus Jakarta Sans',sans-serif;font-size:10px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;padding:3px 10px;border-radius:6px;margin-bottom:10px">
              Step {{ step.num }}
            </div>
            <h3 style="font-size:17px;font-weight:800;color:#1a2422;margin-bottom:8px;font-family:'Plus Jakarta Sans',sans-serif">{{ step.title }}</h3>
            <p style="font-size:13px;color:#4d5856;line-height:1.7">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ CTA BANNER ═══════════ -->
    <section ref="ctaSection" class="scroll-section max-w-7xl mx-auto px-6 pb-24">
      <div style="background:linear-gradient(135deg,#006c53 0%,#005340 50%,#00956f 100%);border-radius:28px;padding:64px 48px;text-align:center;position:relative;overflow:hidden">
        <div style="position:absolute;top:-60px;left:-60px;width:200px;height:200px;background:rgba(142,239,204,0.15);border-radius:50%;filter:blur(40px)"></div>
        <div style="position:absolute;bottom:-40px;right:-40px;width:160px;height:160px;background:rgba(186,234,255,0.1);border-radius:50%;filter:blur(30px)"></div>
        <div style="font-size:56px;margin-bottom:16px">🥚</div>
        <h2 style="font-size:clamp(1.8rem,3.5vw,2.8rem);font-weight:900;color:white;letter-spacing:-0.025em;margin-bottom:14px;position:relative;z-index:1;font-family:'Plus Jakarta Sans',sans-serif">
          Your egg is waiting.<br>Ready to hatch?
        </h2>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;position:relative;z-index:1">
          <button @click="activeTab = 'signup'; scrollToAuth()"
            style="background:white;color:#006c53;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:800;padding:16px 32px;border-radius:50px;border:none;cursor:pointer;display:flex;align-items:center;gap:8px;transition:all 0.2s;box-shadow:0 8px 24px rgba(0,0,0,0.15)"
            @mouseover="e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(0,0,0,0.2)' }"
            @mouseout="e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.15)' }">
            Start for free
            <span class="material-symbols-outlined ms-filled" style="font-size:18px;color:#006c53">arrow_forward</span>
          </button>
          <button @click="scrollTo('how-it-works')"
            style="background:rgba(255,255,255,0.15);color:white;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:700;padding:16px 32px;border-radius:50px;border:1.5px solid rgba(255,255,255,0.3);cursor:pointer;transition:all 0.2s"
            @mouseover="e => e.currentTarget.style.background='rgba(255,255,255,0.25)'"
            @mouseout="e => e.currentTarget.style.background='rgba(255,255,255,0.15)'">
            See how it works
          </button>
        </div>
        <p style="font-size:12px;color:rgba(255,255,255,0.5);margin-top:20px;position:relative;z-index:1">
          VitaPet is for motivation only — not medical advice. Speak to a doctor for health support.
        </p>
      </div>
    </section>

    <!-- ═══════════ FOOTER ═══════════ -->
    <footer style="border-top:1px solid rgba(0,108,83,0.08);background:white">
      <div class="max-w-7xl mx-auto px-6 py-16">
        <div style="display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between;margin-bottom:48px">
          <div style="max-width:260px">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
              <div style="width:32px;height:32px;background:linear-gradient(135deg,#006c53,#00956f);border-radius:10px;display:flex;align-items:center;justify-content:center">
                <span class="material-symbols-outlined ms-filled" style="font-size:18px;color:white">cruelty_free</span>
              </div>
              <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:900;color:#006c53;letter-spacing:-0.02em">VitaPet</span>
            </div>
            <p style="font-size:13px;color:#6e7977;line-height:1.7">A sanctuary for your mind and your virtual companion. Grow together, one day at a time.</p>
            <div style="display:flex;gap:10px;margin-top:16px">
              <div class="icon-btn">
                <span class="material-symbols-outlined" style="font-size:18px;color:#006c53">alternate_email</span>
              </div>
              <div class="icon-btn">
                <span class="material-symbols-outlined" style="font-size:18px;color:#006c53">smartphone</span>
              </div>
            </div>
          </div>

          <div style="display:flex;gap:48px;flex-wrap:wrap">
            <div>
              <p style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:800;color:#1a2422;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:16px">Product</p>
              <div style="display:flex;flex-direction:column;gap:10px">
                <a href="#features" @click.prevent="scrollTo('features')" class="footer-link">Features</a>
                <a href="#how-it-works" @click.prevent="scrollTo('how-it-works')" class="footer-link">How it works</a>
              </div>
            </div>
            <div>
              <p style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:800;color:#1a2422;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:16px">Company</p>
              <div style="display:flex;flex-direction:column;gap:10px">
                <a href="#" class="footer-link">About us</a>
                <a href="#" class="footer-link">Privacy policy</a>
                <a href="#" class="footer-link">Support</a>
              </div>
            </div>
          </div>
        </div>

        <div style="border-top:1px solid rgba(0,108,83,0.08);padding-top:24px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <p style="font-size:12px;color:#8ca5a0">© 2026 VitaPet. All rights reserved.</p>
          <p style="font-size:11px;color:#8ca5a0;text-align:center;max-width:400px">VitaPet is a motivational tool only and does not provide medical advice. Please consult a healthcare professional for health concerns.</p>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref('login')
const authCard = ref(null)
const featuresSection = ref(null)
const howItWorksSection = ref(null)
const ctaSection = ref(null)

const form = ref({ name: '', email: '', password: '' })

const brandItems = [
  'No clinical jargon',
  'AI-powered companion',
  'Zero judgment zone',
  'Under 60 sec daily check-in',
]

const steps = [
  { num: 1, icon: '👤', bg: 'linear-gradient(135deg,#8eefcc,#5dcaa5)', shadow: '0 8px 24px rgba(0,108,83,0.2)', title: 'Create account', desc: 'Sign up in seconds. Your password is always stored safely as a cryptographic hash.' },
  { num: 2, icon: '🎯', bg: 'linear-gradient(135deg,#baeaff,#97defc)', shadow: '0 8px 24px rgba(14,103,129,0.2)', title: 'Pick your habit', desc: 'Choose what you want to work on — smoking, alcohol, gaming or social media.' },
  { num: 3, icon: '🐣', bg: 'linear-gradient(135deg,#8eefcc,#5dcaa5)', shadow: '0 8px 24px rgba(0,108,83,0.2)', title: 'Hatch your pet', desc: 'Name your companion. Watch them hatch. Feel the connection from day one.' },
  { num: 4, icon: '🌱', bg: 'linear-gradient(135deg,#fed9b8,#efcbab)', shadow: '0 8px 24px rgba(117,90,64,0.2)', title: 'Grow together', desc: 'Check in daily. Your pet evolves, earns XP, and celebrates every win with you.' },
]

function handleLogin() {
  router.push('/home')
}

function handleSignup() {
  if (!form.value.email.includes('@')) return
  router.push('/onboarding')
}

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function scrollToAuth() {
  if (authCard.value) authCard.value.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

onMounted(() => {
  const sections = [featuresSection.value, howItWorksSection.value, ctaSection.value].filter(Boolean)
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
    { threshold: 0.1 }
  )
  sections.forEach(s => observer.observe(s))
})
</script>

<style scoped>
.bg-mesh {
  background-color: #f4faf7;
  background-image:
    radial-gradient(ellipse 60% 50% at 20% 20%, rgba(142, 239, 204, 0.25) 0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at 80% 10%, rgba(186, 234, 255, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 40% 60% at 90% 80%, rgba(142, 239, 204, 0.15) 0%, transparent 60%);
}

.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  vertical-align: middle;
}

.ms-filled {
  font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}

.gradient-text {
  background: linear-gradient(135deg, #006c53 0%, #00b882 50%, #00956f 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.gradient-btn {
  background: linear-gradient(135deg, #006c53 0%, #00956f 100%);
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.gradient-btn:hover {
  background: linear-gradient(135deg, #005340 0%, #007a5a 100%);
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(0, 108, 83, 0.3);
}

.gradient-btn:active {
  transform: translateY(0);
}

.pill-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, rgba(142, 239, 204, 0.4), rgba(186, 234, 255, 0.3));
  border: 1px solid rgba(0, 108, 83, 0.15);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 700;
  color: #005340;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.nav-link {
  position: relative;
  font-weight: 600;
  font-size: 14px;
  color: #4d5856;
  transition: color 0.2s;
  text-decoration: none;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #006c53;
  border-radius: 2px;
  transition: width 0.25s ease;
}

.nav-link:hover { color: #006c53; }
.nav-link:hover::after { width: 100%; }

.input-field {
  width: 100%;
  padding: 14px 18px;
  background: #eef6f2;
  border: 1.5px solid transparent;
  border-radius: 14px;
  font-size: 14px;
  font-family: 'Be Vietnam Pro', sans-serif;
  color: #1a2422;
  outline: none;
  transition: all 0.2s ease;
}

.input-field::placeholder { color: #8ca5a0; }
.input-field:focus {
  background: #ffffff;
  border-color: #006c53;
  box-shadow: 0 0 0 4px rgba(0, 108, 83, 0.08);
}

.field-label {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 11px;
  font-weight: 800;
  color: #4d5856;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  display: block;
  margin-bottom: 6px;
}

.feature-card {
  background: white;
  border-radius: 20px;
  padding: 28px;
  border: 1px solid rgba(0, 108, 83, 0.08);
  transition: all 0.3s ease;
  cursor: default;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0, 108, 83, 0.12);
  border-color: rgba(0, 108, 83, 0.2);
}

.card-shadow {
  box-shadow: 0 4px 24px rgba(0, 108, 83, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04);
}

.stat-float {
  background: white;
  border-radius: 18px;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.8);
}

.app-preview {
  background: linear-gradient(145deg, #e8f5ef, #d4ede5);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 108, 83, 0.15), 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.hero-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(0, 108, 83, 0.08);
}

.hero-ring-inner { animation: spin-slow 25s linear infinite; }
.hero-ring-outer { animation: spin-slow 40s linear infinite reverse; }

.scroll-section {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.scroll-section.visible {
  opacity: 1;
  transform: translateY(0);
}

.stagger-1 { opacity: 0; animation: slide-up 0.7s 0.1s ease forwards; }
.stagger-2 { opacity: 0; animation: slide-up 0.7s 0.25s ease forwards; }
.stagger-4 { opacity: 0; animation: slide-up 0.7s 0.55s ease forwards; }
.stagger-5 { opacity: 0; animation: slide-up 0.7s 0.7s ease forwards; }

.footer-link {
  font-size: 13px;
  color: #4d5856;
  text-decoration: none;
  transition: color 0.2s;
}
.footer-link:hover { color: #006c53; }

.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #eef6f2;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}
.icon-btn:hover { background: #d4ede5; }

.animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
.animate-bounce-soft { animation: bounce-soft 2.5s ease-in-out infinite; }
.animate-float-med { animation: float-med 4s ease-in-out infinite; }

@keyframes float-slow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(1deg); }
}

@keyframes float-med {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

@keyframes bounce-soft {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
