/* =========================================================
   BIRTHDAY CARD FOR SILMI NUR ANJARWATI H. (13 MEI)
   Interactive Features:
   1. Envelope Opening Animation
   2. Typewriter Effect
   3. Gentle Music Box Background Music (Web Audio API)
   4. Touch-Swipe & Click Photo Gallery
   5. Secret Message Surprise Modal
   6. Heart & Ribbon Confetti Engine
   7. Interactive Birthday Cake Celebration
   + Swaying / Poppable Watercolor Balloons & Gift Wiggle
   ========================================================= */

(() => {
  "use strict";

  // -------------------- DOM REFERENCES --------------------
  const envelopeScreen = document.getElementById("envelope-screen");
  const envelopeBtn = document.getElementById("envelope-btn");
  const mainApp = document.getElementById("main-app");

  const musicToggle = document.getElementById("music-toggle");
  const typewriterOutput = document.getElementById("typewriter-output");
  const replayTypeBtn = document.getElementById("replay-type-btn");

  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const footerSurpriseBtn = document.getElementById("footer-surprise-btn");
  const surpriseModal = document.getElementById("surprise-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");
  const modalConfettiBtn = document.getElementById("modal-confetti-btn");

  const galleryViewport = document.getElementById("gallery-viewport");
  const galleryTrack = document.getElementById("gallery-track");
  const prevPhotoBtn = document.getElementById("prev-photo");
  const nextPhotoBtn = document.getElementById("next-photo");
  const galleryDots = document.getElementById("gallery-dots");

  const birthdayCake = document.getElementById("birthday-cake");
  const celebrateCakeBtn = document.getElementById("celebrate-cake-btn");
  const cakeStatus = document.getElementById("cake-status");
  const cakeSparkles = document.getElementById("cake-sparkles");

  const ambientLayer = document.getElementById("ambient-layer");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");

  // -------------------- CONFETTI ENGINE --------------------
  let confettiPieces = [];
  let confettiRaf = null;
  const CONFETTI_COLORS = [
    "#f2a7b6", "#e47b90", "#c45f71", "#f8dce2",
    "#ebd6b7", "#d9be94", "#ffffff", "#f5c2cc"
  ];

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function launchConfetti(count = 110, originX = 0.5, originY = 0.4) {
    const startX = confettiCanvas.width * originX;
    const startY = confettiCanvas.height * originY;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 10;
      const shapes = ["rect", "circle", "heart"];
      confettiPieces.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed * (0.85 + Math.random() * 0.4),
        vy: Math.sin(angle) * speed - (4 + Math.random() * 5),
        size: 6 + Math.random() * 8,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        gravity: 0.19 + Math.random() * 0.08,
        drag: 0.985,
        alpha: 1,
        decay: 0.006 + Math.random() * 0.006
      });
    }

    if (!confettiRaf) animateConfetti();
  }

  function drawHeart(x, y, size, color, rotation, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const s = size * 0.55;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.4);
    ctx.bezierCurveTo(-s, -s * 0.6, -s * 1.4, s * 0.7, 0, s * 1.45);
    ctx.bezierCurveTo(s * 1.4, s * 0.7, s, -s * 0.6, 0, s * 0.4);
    ctx.fill();
    ctx.restore();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces = confettiPieces.filter((p) => p.alpha > 0.02 && p.y < confettiCanvas.height + 60);

    for (const p of confettiPieces) {
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.shape === "heart") {
        drawHeart(p.x, p.y, p.size, p.color, p.rotation, Math.max(0, p.alpha));
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.55);
        }
        ctx.restore();
      }
    }

    if (confettiPieces.length > 0) {
      confettiRaf = requestAnimationFrame(animateConfetti);
    } else {
      confettiRaf = null;
    }
  }

  // -------------------- AMBIENT FLOATING PETALS & HEARTS --------------------
  function spawnAmbientParticle() {
    const symbols = ["♡", "✦", "🌸", "❀", "·"];
    const el = document.createElement("span");
    el.className = "ambient-float";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${12 + Math.random() * 12}px`;
    el.style.color = ["#e498a7", "#d98292", "#ebd6b7", "#f2b8c3"][Math.floor(Math.random() * 4)];
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
    const dur = 8 + Math.random() * 7;
    el.style.animationDuration = `${dur}s`;
    ambientLayer.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000 + 200);
  }
  setInterval(spawnAmbientParticle, 1300);

  // -------------------- WATERCOLOR BALLOON CLUSTERS & BOUQUETS --------------------
  function buildBalloons(containerId, side) {
    const el = document.getElementById(containerId) || document.querySelector(`.${containerId}`);
    if (!el) return;

    const specs = [
      { w: 66, h: 82, x: 4,  y: 4,   rotA: -4, rotB: 3,  dur: 4.6, delay: 0.1 },
      { w: 72, h: 90, x: 48, y: 12,  rotA: 2,  rotB: -4, dur: 5.1, delay: 0.5 },
      { w: 58, h: 72, x: 98, y: 2,   rotA: -3, rotB: 4,  dur: 4.3, delay: 0.9 },
      { w: 64, h: 78, x: 16, y: 74,  rotA: 3,  rotB: -3, dur: 5.3, delay: 0.3 },
      { w: 70, h: 86, x: 64, y: 86,  rotA: -4, rotB: 2,  dur: 4.8, delay: 0.7 },
      { w: 56, h: 70, x: 112, y: 68, rotA: 2,  rotB: -4, dur: 4.5, delay: 1.1 },
      { w: 60, h: 76, x: 4,  y: 146, rotA: -3, rotB: 3,  dur: 5.0, delay: 0.4 },
      { w: 66, h: 80, x: 54, y: 162, rotA: 3,  rotB: -3, dur: 4.4, delay: 0.8 },
      { w: 54, h: 66, x: 102, y: 152, rotA: -2, rotB: 4, dur: 5.2, delay: 0.2 },
      { w: 58, h: 74, x: 24, y: 226, rotA: 2,  rotB: -3, dur: 4.7, delay: 0.6 },
      { w: 56, h: 70, x: 74, y: 242, rotA: -3, rotB: 2,  dur: 5.1, delay: 1.0 }
    ];

    specs.forEach((b) => {
      const div = document.createElement("div");
      div.className = "balloon-item";
      div.style.width = `${b.w}px`;
      div.style.height = `${b.h}px`;
      div.style[side] = `${b.x}px`;
      div.style.top = `${b.y}px`;
      div.style.setProperty("--rot-a", `${b.rotA}deg`);
      div.style.setProperty("--rot-b", `${b.rotB}deg`);
      div.style.setProperty("--dur", `${b.dur}s`);
      div.style.setProperty("--delay", `${b.delay}s`);

      div.addEventListener("click", (e) => {
        div.classList.remove("is-booped");
        void div.offsetWidth;
        div.classList.add("is-booped");
        const rect = div.getBoundingClientRect();
        launchConfetti(
          14,
          (rect.left + rect.width / 2) / window.innerWidth,
          (rect.top + rect.height / 2) / window.innerHeight
        );
        playSparkleChime(880 + Math.random() * 280);
        e.stopPropagation();
      });

      el.appendChild(div);
    });
  }

  function buildBouquetSVG(flipped = false) {
    const flip = flipped ? 'transform="scale(-1,1) translate(-210,0)"' : "";
    return `
      <svg viewBox="0 0 210 215" style="width:100%;height:auto;display:block;filter:drop-shadow(0 8px 16px rgba(180,98,114,0.12));">
        <g ${flip} filter="url(#watercolor-soft)">
          <!-- Sage Eucalyptus leaves -->
          <ellipse cx="48" cy="148" rx="34" ry="13" transform="rotate(-38 48 148)" fill="url(#leaf-sage)" />
          <ellipse cx="86" cy="168" rx="30" ry="11" transform="rotate(24 86 168)" fill="#8fa992" />
          <ellipse cx="128" cy="120" rx="28" ry="11" transform="rotate(-22 128 120)" fill="url(#leaf-sage)" />
          <ellipse cx="64" cy="70" rx="26" ry="10" transform="rotate(-70 64 70)" fill="#a2bda4" />
          <ellipse cx="146" cy="86" rx="24" ry="9" transform="rotate(-48 146 86)" fill="#b2c8b4" />
          <!-- Eucalyptus stems -->
          <path d="M72 195 Q78 135 58 60" stroke="#78947d" stroke-width="2.6" fill="none" />
          <path d="M84 195 Q110 140 148 92" stroke="#78947d" stroke-width="2.2" fill="none" />
          <!-- Blush & cream peonies -->
          <g transform="translate(88,114)">
            <circle cx="0" cy="0" r="38" fill="#f7cfd6" />
            <circle cx="-14" cy="-10" r="18" fill="#fae2e7" />
            <circle cx="14" cy="-8" r="18" fill="#f8d4dc" />
            <circle cx="0" cy="14" r="18" fill="#f2c0cb" />
            <circle cx="0" cy="-2" r="20" fill="url(#rose-center)" />
            <path d="M-12 0 C-8 -12, 10 -12, 12 0 C12 10, -6 12, -8 2 C-10 -5, 4 -8, 6 -1" fill="none" stroke="#c87b89" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          </g>
          <g transform="translate(46,90)">
            <circle cx="0" cy="0" r="26" fill="#fae9da" />
            <circle cx="0" cy="0" r="18" fill="url(#cream-rose)" />
            <path d="M-8 0 C-5 -8, 6 -8, 8 0 C8 7, -4 8, -5 2" fill="none" stroke="#dfba9c" stroke-width="1.6" stroke-linecap="round" />
          </g>
          <g transform="translate(128,154)">
            <circle cx="0" cy="0" r="24" fill="#f5c6d0" />
            <circle cx="0" cy="0" r="16" fill="url(#rose-center)" />
          </g>
          <g transform="translate(52,158)">
            <circle cx="0" cy="0" r="22" fill="#f9e6d6" />
            <circle cx="0" cy="0" r="14" fill="url(#cream-rose)" />
          </g>
          <!-- Baby's breath dots -->
          <g fill="#fff8f5" opacity="0.92">
            <circle cx="122" cy="70" r="4" /><circle cx="132" cy="64" r="3" />
            <circle cx="102" cy="62" r="3.5" /><circle cx="144" cy="118" r="3.2" />
            <circle cx="34" cy="128" r="3.5" />
          </g>
          <!-- Champagne satin ribbon bow at base -->
          <path d="M78 190 C54 172, 42 194, 68 198 Z" fill="url(#ribbon-gold)" />
          <path d="M84 190 C108 172, 120 194, 94 198 Z" fill="url(#ribbon-gold)" />
          <circle cx="81" cy="192" r="7" fill="#e5caa3" />
        </g>
      </svg>`;
  }

  buildBalloons("cluster-left", "left");
  buildBalloons("cluster-right", "right");
  document.querySelector(".bouquet-left").innerHTML = buildBouquetSVG(false);
  document.querySelector(".bouquet-right").innerHTML = buildBouquetSVG(true);

  // Interactive gift boxes confetti pop
  document.querySelectorAll(".gift-corner").forEach((gift) => {
    gift.addEventListener("click", () => {
      const rect = gift.getBoundingClientRect();
      launchConfetti(
        32,
        (rect.left + rect.width / 2) / window.innerWidth,
        (rect.top + rect.height / 2) / window.innerHeight
      );
      playSparkleChime(659.25);
    });
  });

  // -------------------- 3. WEB AUDIO MUSIC BOX --------------------
  let audioCtx = null;
  let isPlaying = false;
  let melodyTimer = null;
  let noteIndex = 0;

  // Sweet "Happy Birthday" melody (Hz, duration in beats)
  const HAPPY_BIRTHDAY = [
    [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [349.23, 1.0], [329.63, 2.0],
    [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [392.00, 1.0], [349.23, 2.0],
    [261.63, 0.75], [261.63, 0.25], [523.25, 1.0], [440.00, 1.0], [349.23, 1.0], [329.63, 1.0], [293.66, 1.8],
    [466.16, 0.75], [466.16, 0.25], [440.00, 1.0], [349.23, 1.0], [392.00, 1.0], [349.23, 2.4]
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playMusicBoxNote(freq, durSec) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // Warm celesta fundamental
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now); // bell harmonic

    const harmGain = audioCtx.createGain();
    harmGain.gain.setValueAtTime(0.06, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durSec * 1.45);

    osc1.connect(gain);
    osc2.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durSec * 1.5);
    osc2.stop(now + durSec * 1.5);
  }

  function playSparkleChime(freq = 880) {
    ensureAudio();
    if (!audioCtx) return;
    playMusicBoxNote(freq, 0.35);
    setTimeout(() => playMusicBoxNote(freq * 1.25, 0.45), 70);
  }

  function playCelebrationFanfare() {
    ensureAudio();
    if (!audioCtx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => playMusicBoxNote(f, 0.7), idx * 95);
    });
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    const [freq, beats] = HAPPY_BIRTHDAY[noteIndex];
    const beatMs = 460;
    const durMs = beats * beatMs;
    playMusicBoxNote(freq, durMs / 1000);
    noteIndex = (noteIndex + 1) % HAPPY_BIRTHDAY.length;
    melodyTimer = setTimeout(scheduleNextNote, durMs);
  }

  function startMusic() {
    ensureAudio();
    if (isPlaying) return;
    isPlaying = true;
    musicToggle.classList.add("is-playing");
    musicToggle.setAttribute("aria-pressed", "true");
    scheduleNextNote();
  }

  function stopMusic() {
    isPlaying = false;
    clearTimeout(melodyTimer);
    musicToggle.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
  }

  musicToggle.addEventListener("click", () => {
    if (isPlaying) stopMusic();
    else startMusic();
  });

  // -------------------- 2. TYPEWRITER EFFECT --------------------
  const GREETING_MESSAGE =
    "Selamat ulang tahun yang ke-spesial ya, sayang! Semoga hari ini sehangat senyummu, dan semua doa baik selalu memelukmu. 💗";
  let typeTimer = null;

  function runTypewriter(text = GREETING_MESSAGE) {
    clearTimeout(typeTimer);
    typewriterOutput.textContent = "";
    let i = 0;

    function tick() {
      if (i < text.length) {
        typewriterOutput.textContent += text.charAt(i);
        i++;
        const char = text.charAt(i - 1);
        const delay = char === "," || char === "." ? 140 : 38 + Math.random() * 24;
        typeTimer = setTimeout(tick, delay);
      }
    }
    tick();
  }

  replayTypeBtn.addEventListener("click", () => {
    runTypewriter();
    playSparkleChime(784);
  });

  // -------------------- 1. ENVELOPE OPENING FLOW --------------------
  let hasOpenedEnvelope = false;

  envelopeBtn.addEventListener("click", () => {
    if (hasOpenedEnvelope) return;
    hasOpenedEnvelope = true;
    envelopeBtn.classList.add("is-open");

    // Start gentle music box on first user gesture
    startMusic();
    // Little burst from the envelope
    launchConfetti(80, 0.5, 0.45);

    setTimeout(() => {
      envelopeScreen.classList.add("is-leaving");
      mainApp.classList.remove("is-hidden");

      // Grand entrance confetti showers on both sides!
      setTimeout(() => {
        launchConfetti(75, 0.18, 0.3);
        launchConfetti(75, 0.82, 0.3);
        runTypewriter();
      }, 280);
    }, 1050);
  });

  // -------------------- 4. PHOTO GALLERY (CLICK & SWIPE) --------------------
  const slides = Array.from(galleryTrack.children);
  let currentSlide = 0;

  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = "gallery-dot";
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Lihat foto ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    galleryDots.appendChild(dot);
  });

  const dotButtons = Array.from(galleryDots.children);

  function goToSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    dotButtons.forEach((d, i) => {
      d.classList.toggle("is-active", i === currentSlide);
      d.setAttribute("aria-selected", i === currentSlide ? "true" : "false");
    });
  }

  prevPhotoBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextPhotoBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

  // Touch & mouse swipe support
  let touchStartX = 0;
  let touchDeltaX = 0;
  let isDragging = false;

  galleryViewport.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    touchDeltaX = 0;
    isDragging = true;
  }, { passive: true });

  galleryViewport.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    touchDeltaX = e.touches[0].clientX - touchStartX;
  }, { passive: true });

  galleryViewport.addEventListener("touchend", () => {
    if (!isDragging) return;
    isDragging = false;
    if (Math.abs(touchDeltaX) > 45) {
      if (touchDeltaX < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  });

  galleryViewport.addEventListener("mousedown", (e) => {
    touchStartX = e.clientX;
    touchDeltaX = 0;
    isDragging = true;
  });

  window.addEventListener("mouseup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    touchDeltaX = e.clientX - touchStartX;
    if (Math.abs(touchDeltaX) > 50) {
      if (touchDeltaX < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  });

  goToSlide(0);

  // -------------------- 7. BIRTHDAY CAKE CELEBRATION --------------------
  let candlesOut = false;
  const candles = document.querySelectorAll(".candle");

  function spawnCakeSparkles() {
    cakeSparkles.innerHTML = "";
    const chars = ["✨", "💗", "🎉", "✦", "🌸"];
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement("span");
      sp.textContent = chars[i % chars.length];
      sp.style.position = "absolute";
      sp.style.left = `${10 + Math.random() * 80}%`;
      sp.style.top = `${15 + Math.random() * 65}%`;
      sp.style.fontSize = `${14 + Math.random() * 14}px`;
      sp.style.animation = `twinkle ${1.2 + Math.random()}s ease-in-out infinite`;
      cakeSparkles.appendChild(sp);
    }
  }

  celebrateCakeBtn.addEventListener("click", () => {
    if (!candlesOut) {
      candlesOut = true;
      candles.forEach((c) => c.classList.add("is-out"));
      birthdayCake.classList.remove("celebrating");
      void birthdayCake.offsetWidth;
      birthdayCake.classList.add("celebrating");

      cakeStatus.textContent = "Yeayyy! Semoga semua doa & harapan Silmi terkabul ya! 🥳💗";
      celebrateCakeBtn.innerHTML = "🕯️ Nyalakan Lilin Lagi";
      spawnCakeSparkles();
      playCelebrationFanfare();

      const rect = birthdayCake.getBoundingClientRect();
      launchConfetti(
        130,
        (rect.left + rect.width / 2) / window.innerWidth,
        Math.max(0.2, (rect.top + 40) / window.innerHeight)
      );
      setTimeout(() => launchConfetti(60, 0.25, 0.3), 350);
      setTimeout(() => launchConfetti(60, 0.75, 0.3), 500);
    } else {
      candlesOut = false;
      candles.forEach((c) => c.classList.remove("is-out"));
      cakeSparkles.innerHTML = "";
      cakeStatus.textContent = "Lilinnya nyala lagi! Siap buat wish berikutnya? ✨";
      celebrateCakeBtn.innerHTML = "🎉 Tiup Lilin &amp; Rayakan!";
      playSparkleChime(659.25);
    }
  });

  // -------------------- 5. SECRET MESSAGE SURPRISE MODAL --------------------
  function openSurpriseModal() {
    surpriseModal.hidden = false;
    document.body.style.overflow = "hidden";
    playCelebrationFanfare();
    launchConfetti(90, 0.5, 0.35);
    setTimeout(() => launchConfetti(50, 0.2, 0.28), 260);
    setTimeout(() => launchConfetti(50, 0.8, 0.28), 420);
  }

  function closeSurpriseModal() {
    surpriseModal.hidden = true;
    document.body.style.overflow = "";
  }

  openSurpriseBtn.addEventListener("click", openSurpriseModal);
  footerSurpriseBtn.addEventListener("click", openSurpriseModal);
  closeModalBtn.addEventListener("click", closeSurpriseModal);
  modalBackdrop.addEventListener("click", closeSurpriseModal);
  modalDoneBtn.addEventListener("click", () => {
    closeSurpriseModal();
    launchConfetti(45, 0.5, 0.5);
  });
  modalConfettiBtn.addEventListener("click", () => {
    launchConfetti(120, 0.5, 0.38);
    playSparkleChime(880);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !surpriseModal.hidden) closeSurpriseModal();
  });
})();
