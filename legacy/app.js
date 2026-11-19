// ==========================================
// Garvit Singla Portfolio - Hero Section Logic
// ==========================================

// 1. Live Indian Standard Time (IST) Clock
function initClock() {
  const clockElement = document.getElementById('ist-clock');
  if (!clockElement) return;

  function updateTime() {
    const now = new Date();
    // Format in Asia/Kolkata timezone
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    };
    try {
      const timeString = new Intl.DateTimeFormat([], options).format(now);
      clockElement.textContent = `${timeString} IST`;
    } catch (e) {
      // Fallback calculation for UTC+5:30
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const istDate = new Date(utc + 3600000 * 5.5);
      const hours = String(istDate.getHours()).padStart(2, '0');
      const minutes = String(istDate.getMinutes()).padStart(2, '0');
      clockElement.textContent = `${hours}:${minutes} IST`;
    }
  }

  updateTime();
  setInterval(updateTime, 1000);
}

// 2. Light / Dark Theme Switcher
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const toggleThumb = document.getElementById('theme-toggle-thumb');
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');

  // Check saved preference or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = savedTheme ? savedTheme === 'dark' : (prefersDark || true);

  applyTheme(isDark);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentlyDark = html.classList.contains('dark');
      applyTheme(!currentlyDark);
    });
  }

  function applyTheme(dark) {
    if (dark) {
      html.classList.add('dark');
      document.body.classList.remove('dot-grid-light');
      document.body.classList.add('dot-grid-dark');
      localStorage.setItem('portfolio-theme', 'dark');
      if (themeToggle) {
        themeToggle.setAttribute('aria-checked', 'true');
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
      }
      if (toggleThumb) {
        toggleThumb.style.transform = 'translateX(28px)';
      }
      if (sunIcon) sunIcon.style.opacity = '0.25';
      if (moonIcon) moonIcon.style.opacity = '1';
    } else {
      html.classList.remove('dark');
      document.body.classList.remove('dot-grid-dark');
      document.body.classList.add('dot-grid-light');
      localStorage.setItem('portfolio-theme', 'light');
      if (themeToggle) {
        themeToggle.setAttribute('aria-checked', 'false');
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
      }
      if (toggleThumb) {
        toggleThumb.style.transform = 'translateX(0px)';
      }
      if (sunIcon) sunIcon.style.opacity = '1';
      if (moonIcon) moonIcon.style.opacity = '0.25';
    }
  }
}

// 3. Web Audio API - Procedural Graphite Pencil Scratch Synthesizer
let audioCtx = null;
let isMuted = false;

function playPencilScratch(durationMs = 60) {
  if (isMuted) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const bufferSize = audioCtx.sampleRate * (durationMs / 1000);
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // White noise with random micro-bursts to simulate paper tooth friction
      output[i] = (Math.random() * 2 - 1) * (0.3 + 0.7 * Math.random());
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    // Bandpass filter to match graphite scratching sound frequency (2200Hz)
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 2200 + Math.random() * 600;
    bandpass.Q.value = 3.0;

    // Envelope
    const gainNode = audioCtx.createGain();
    const now = audioCtx.currentTime;
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + (durationMs / 1000));

    whiteNoise.connect(bandpass);
    bandpass.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    whiteNoise.start(now);
    whiteNoise.stop(now + (durationMs / 1000));
  } catch (err) {
    // Graceful fallback if audio context blocked by browser policy
  }
}

// 4. Handwriting Typewriter & Underline Replay
function initHandwriting() {
  const replayBtn = document.getElementById('replay-handwriting');
  const muteBtn = document.getElementById('mute-audio');
  const muteIcon = document.getElementById('mute-icon');
  const polaroid = document.getElementById('polaroid-card');
  const headlineName = document.getElementById('headline-name');
  const scribbleSvg = document.getElementById('scribble-underline');
  const highlightSpans = document.querySelectorAll('.marker-highlight-span');

  let isAnimating = false;

  function triggerReplay() {
    if (isAnimating) return;
    isAnimating = true;

    // Reset underline scribble
    if (scribbleSvg) {
      scribbleSvg.classList.add('scribble-hidden');
    }

    // Reset highlight markers
    highlightSpans.forEach(span => {
      const rot = span.getAttribute('data-rotation') || '0deg';
      span.style.transform = `rotate(${rot}) scaleX(0)`;
      span.style.opacity = '0';
    });

    // Animate title letters
    const fullText = "hardeep shetty";
    if (headlineName) {
      headlineName.textContent = "";
      let charIndex = 0;

      const typeInterval = setInterval(() => {
        if (charIndex < fullText.length) {
          headlineName.textContent += fullText[charIndex];
          playPencilScratch(50);
          charIndex++;
        } else {
          clearInterval(typeInterval);

          // Animate scribble underline
          setTimeout(() => {
            if (scribbleSvg) {
              scribbleSvg.classList.remove('scribble-hidden');
              playPencilScratch(120);
            }

            // Staggered reveal of highlight markers
            highlightSpans.forEach((span, idx) => {
              setTimeout(() => {
                const rot = span.getAttribute('data-rotation') || '0deg';
                span.style.opacity = '1';
                span.style.transform = `rotate(${rot}) scaleX(1)`;
                playPencilScratch(70);
                if (idx === highlightSpans.length - 1) {
                  isAnimating = false;
                }
              }, 180 * (idx + 1));
            });
          }, 250);
        }
      }, 70);
    }
  }

  // Initial trigger after short delay
  setTimeout(triggerReplay, 400);

  if (replayBtn) {
    replayBtn.addEventListener('click', triggerReplay);
  }
  if (polaroid) {
    polaroid.addEventListener('click', triggerReplay);
  }

  // Audio Mute Toggle
  if (muteBtn && muteIcon) {
    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      if (isMuted) {
        muteBtn.setAttribute('aria-label', 'Unmute pencil sound');
        muteIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
      } else {
        muteBtn.setAttribute('aria-label', 'Mute pencil sound');
        muteIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`;
        playPencilScratch(80);
      }
    });
  }
}

// 5. Interactive Modal for Motivational Posters
function initPosterModal() {
  const modal = document.getElementById('poster-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalStory = document.getElementById('modal-story');
  const modalClose = document.getElementById('modal-close');
  const posterCards = document.querySelectorAll('.poster-trigger');

  const posterData = {
    'extra-mile': {
      title: 'Measure Twice, Cut Once, Ship Always',
      story: 'My personal motto. High engineering precision and deliberate preparation, coupled with an unrelenting commitment to ship finished products to users.',
      img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80'
    },
    'do-it-badly': {
      title: 'Pixel-Perfect Obsession (PPO)',
      story: '“If it’s off by 2px, I’d notice it.” Balancing relentless craft and visual rigor with scalable system architecture.',
      img: 'https://www.garvitsingla.in/posters/poster-do-it-badly.jpg'
    },
    'andes-flight': {
      title: 'Public by Default',
      story: 'Building in the open, sharing code, process, and architectural decisions. Receptive to constructive critique and continuous learning.',
      img: 'https://www.garvitsingla.in/posters/poster-andes-flight.jpg'
    },
    'dream-true': {
      title: '“I Have to Finish This” Mentality',
      story: 'Unable to sit straight without seeing a task through to clean completion. Ownership from inception to production.',
      img: 'https://www.garvitsingla.in/posters/poster-dream-true.jpg'
    }
  };

  posterCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-poster');
      const data = posterData[key];
      if (data && modal) {
        modalImg.src = data.img;
        modalTitle.textContent = data.title;
        modalStory.textContent = data.story;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function closeModal() {
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initTheme();
  initHandwriting();
  initPosterModal();
});
