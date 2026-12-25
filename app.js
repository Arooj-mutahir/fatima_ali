/* ==========================================================================
   ROYAL WEDDING INVITATION — SEQUENCER, PARTICLES & ROYAL MELODY
   ========================================================================== */
(function () {
  'use strict';

  const SCENES = [
    { name: 'Opening', duration: 10500, theme: 'royal' },
    { name: 'Wedding', duration: 7500, theme: 'royal' },
    { name: 'Guests & R.S.V.P.', duration: 10500, theme: 'royal' }
  ];

  /* ------------------------------------------------------------------------
     1. GOLDEN BOKEH PARTICLES & DRIFTING PETALS ENGINE
     ------------------------------------------------------------------------ */
  class ParticleEngine {
    constructor(canvas, container) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.container = container;
      this.width = 540;
      this.height = 960;
      this.theme = 'royal';
      this.particles = [];
      this.petals = [];
      this.running = true;

      this.resize();
      this.seed();

      if (window.ResizeObserver) {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(container);
      } else {
        window.addEventListener('resize', () => this.resize());
      }
    }

    resize() {
      const rect = this.container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = Math.max(rect.width, 320);
      this.height = Math.max(rect.height, 560);
      this.canvas.width = Math.round(this.width * dpr);
      this.canvas.height = Math.round(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    seed() {
      this.particles = Array.from({ length: 48 }, () => this.makeSpark(true));
      this.petals = Array.from({ length: 14 }, () => this.makePetal(true));
    }

    makeSpark(randomY) {
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 12,
        r: 1 + Math.random() * 2.6,
        vy: -(0.18 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: 0.25 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.015 + Math.random() * 0.03
      };
    }

    makePetal(randomY) {
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -18,
        size: 3.2 + Math.random() * 4.5,
        vy: 0.35 + Math.random() * 0.55,
        vx: (Math.random() - 0.35) * 0.45,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        alpha: 0.45 + Math.random() * 0.35
      };
    }

    setTheme(theme) {
      this.theme = theme;
    }

    tick() {
      if (!this.running) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Draw rising golden stardust
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y < -16) {
          this.particles[i] = this.makeSpark(false);
          continue;
        }

        const glow = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.6);
        grad.addColorStop(0, `rgba(255, 246, 204, ${glow})`);
        grad.addColorStop(0.5, `rgba(230, 188, 92, ${glow * 0.65})`);
        grad.addColorStop(1, 'rgba(230, 188, 92, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw gently drifting petals (peach-blush for royal scenes, marigold for Mehndi)
      for (let i = 0; i < this.petals.length; i++) {
        const pt = this.petals[i];
        pt.x += pt.vx + Math.sin(pt.y * 0.014) * 0.25;
        pt.y += pt.vy;
        pt.rot += pt.vRot;

        if (pt.y > this.height + 20 || pt.x < -30 || pt.x > this.width + 30) {
          this.petals[i] = this.makePetal(false);
          continue;
        }

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle =
          this.theme === 'mehndi'
            ? i % 2 === 0
              ? '#f7b801'
              : '#f16a1a'
            : i % 2 === 0
            ? '#f5c2ac'
            : '#fff1e6';
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size, pt.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. SOFT ROYAL AMBIENT MELODY (WEB AUDIO API — NO EXTERNAL FILES)
     ------------------------------------------------------------------------ */
  class RoyalAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.isPlaying = false;
      this.noteTimer = null;
      this.stepIndex = 0;
      this.droneOscs = [];

      // Serene Raag Bhupali / Yaman inspired pentatonic frequencies (C# major pentatonic)
      this.scale = [277.18, 311.13, 349.23, 415.3, 466.16, 554.37, 622.25, 698.46];
      this.phrase = [0, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 5, 6, 5, 4, 3];
    }

    initContext() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      // Soft warm echo feedback loop for palace hall ambience
      this.delay = this.ctx.createDelay();
      this.delay.delayTime.value = 0.42;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.32;
      this.delayFilter = this.ctx.createBiquadFilter();
      this.delayFilter.type = 'lowpass';
      this.delayFilter.frequency.value = 1400;

      this.delay.connect(this.delayFilter);
      this.delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delay);
      this.delayFilter.connect(this.master);

      this.master.connect(this.ctx.destination);
    }

    startDrone() {
      if (!this.ctx || this.droneOscs.length > 0) return;
      const droneFreqs = [138.59, 207.65]; // C#3 + G#3 warm tanpura fifth
      droneFreqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        filter.type = 'lowpass';
        filter.frequency.value = 420;
        gain.gain.value = idx === 0 ? 0.075 : 0.045;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.master);
        osc.start();
        this.droneOscs.push({ osc, gain });
      });
    }

    pluckNote(freq) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(620, now + 2.4);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

      osc.connect(filter);
      overtone.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      gain.connect(this.delay);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 2.9);
      overtone.stop(now + 2.9);
    }

    start() {
      this.initContext();
      if (!this.ctx) return false;

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.startDrone();
      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.001), now);
      this.master.gain.linearRampToValueAtTime(0.5, now + 1.1);

      if (!this.noteTimer) {
        const playNext = () => {
          if (!this.isPlaying) return;
          const idx = this.phrase[this.stepIndex % this.phrase.length];
          this.pluckNote(this.scale[idx]);
          this.stepIndex += 1;
          const jitter = 950 + (this.stepIndex % 3 === 0 ? 450 : 0);
          this.noteTimer = window.setTimeout(playNext, jitter);
        };
        playNext();
      }
      return true;
    }

    stop() {
      this.isPlaying = false;
      if (this.noteTimer) {
        clearTimeout(this.noteTimer);
        this.noteTimer = null;
      }
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(this.master.gain.value, now);
        this.master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      }
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
        return false;
      }
      return this.start();
    }
  }

  /* ------------------------------------------------------------------------
     3. SCENE SEQUENCER & INTERACTIVE CONTROLS
     ------------------------------------------------------------------------ */
  function initInvitation() {
    if (window.RoyalArtwork) {
      window.RoyalArtwork.mountAllArtwork();
    }

    const stage = document.getElementById('cardStage');
    const sceneEls = Array.from(document.querySelectorAll('.scene'));
    const pills = Array.from(document.querySelectorAll('.progress-pill'));
    const sceneNameLabel = document.getElementById('sceneNameLabel');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const musicBtn = document.getElementById('musicBtn');
    const musicLabel = document.getElementById('musicLabel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const audioToast = document.getElementById('audioToast');

    const particles = new ParticleEngine(document.getElementById('particleCanvas'), stage);
    const audio = new RoyalAudioEngine();

    let currentIndex = 0;
    let isAutoPlaying = true;
    let elapsedInScene = 0;
    let lastTimestamp = performance.now();

    function resetSceneAnimations(sceneEl) {
      const animatedNodes = sceneEl.querySelectorAll(
        '.reveal-item, .arch-reveal, .couple-promenade, .walk-stride-bob, .groom-leg-front, .groom-leg-back'
      );
      animatedNodes.forEach((node) => {
        node.style.animation = 'none';
      });
      // Force single layout flush to restart CSS keyframes cleanly
      void sceneEl.offsetWidth;
      animatedNodes.forEach((node) => {
        node.style.animation = '';
      });
    }

    function goToScene(index) {
      const target = ((index % SCENES.length) + SCENES.length) % SCENES.length;
      currentIndex = target;
      elapsedInScene = 0;

      sceneEls.forEach((el, idx) => {
        const isActive = idx === target;
        el.classList.toggle('active', isActive);
        el.setAttribute('aria-hidden', String(!isActive));
        if (isActive) {
          resetSceneAnimations(el);
        }
      });

      pills.forEach((pill, idx) => {
        const bar = pill.querySelector('span');
        pill.classList.toggle('active', idx === target);
        pill.classList.toggle('completed', idx < target);
        if (idx < target) {
          bar.style.width = '100%';
        } else if (idx > target) {
          bar.style.width = '0%';
        } else {
          bar.style.width = '0%';
        }
      });

      sceneNameLabel.textContent = SCENES[target].name;
      particles.setTheme(SCENES[target].theme);
    }

    function togglePlayPause() {
      isAutoPlaying = !isAutoPlaying;
      playPauseBtn.classList.toggle('is-paused', !isAutoPlaying);
    }

    function enableMusic() {
      const active = audio.start();
      musicBtn.classList.toggle('is-playing', active);
      musicLabel.textContent = active ? 'Playing' : 'Music';
      audioToast.classList.add('hidden');
    }

    function toggleMusic() {
      const active = audio.toggle();
      musicBtn.classList.toggle('is-playing', active);
      musicLabel.textContent = active ? 'Playing' : 'Music';
      audioToast.classList.add('hidden');
    }

    // Bind Controls
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        goToScene(Number(pill.dataset.scene));
      });
    });

    prevBtn.addEventListener('click', () => goToScene(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToScene(currentIndex + 1));
    playPauseBtn.addEventListener('click', togglePlayPause);
    musicBtn.addEventListener('click', toggleMusic);
    audioToast.addEventListener('click', enableMusic);

    // Keyboard Support
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') goToScene(currentIndex + 1);
      else if (e.key === 'ArrowLeft') goToScene(currentIndex - 1);
      else if (e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
      }
    });

    // Touch Swipe Support for Mobile
    let touchStartX = null;
    let touchStartY = null;
    stage.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchend',
      (e) => {
        if (touchStartX === null || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          if (dx < 0) goToScene(currentIndex + 1);
          else goToScene(currentIndex - 1);
        }
      },
      { passive: true }
    );

    // Hide audio toast politely after 9s if untouched
    window.setTimeout(() => {
      audioToast.classList.add('hidden');
    }, 9000);

    // Main Animation Loop
    function frame(now) {
      const dt = Math.min(now - lastTimestamp, 100);
      lastTimestamp = now;

      particles.tick();

      if (isAutoPlaying) {
        const dur = SCENES[currentIndex].duration;
        elapsedInScene += dt;
        const progress = Math.min((elapsedInScene / dur) * 100, 100);
        const activeBar = pills[currentIndex].querySelector('span');
        if (activeBar) {
          activeBar.style.width = `${progress}%`;
        }
        if (elapsedInScene >= dur) {
          goToScene(currentIndex + 1);
        }
      }

      requestAnimationFrame(frame);
    }

    goToScene(0);
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInvitation);
  } else {
    initInvitation();
  }
})();
