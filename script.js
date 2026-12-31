
// =====================================
// 1. TWINKLING STARS
// =====================================

const stars = document.getElementById('stars');

for (let i = 0; i < 105; i++) {
  const s = document.createElement('span');
  s.className = 'star';
  s.style.left = Math.random() * 100 + '%';
  s.style.top = Math.random() * 100 + '%';
  s.style.opacity = 0.2 + Math.random() * 0.7;
  s.style.animationDelay = Math.random() * 3 + 's';
  stars.appendChild(s);
}


// =====================================
// 2. OPEN SURPRISE
// =====================================

const chapters = ['intro', 'letter', 'habits', 'wishes', 'final'];

document.getElementById('openSurprise').addEventListener('click', () => {
  chapters.forEach((id, i) => {
    const el = document.getElementById(id);
    el.classList.remove('hidden');
    el.style.animationDelay = i * 120 + 'ms';
  });

  const button = document.getElementById('openSurprise');
  button.textContent = 'A little surprise, just for you ♥';
  button.disabled = true;

  fireworks();

  document.getElementById('intro').scrollIntoView({
    behavior: 'smooth'
  });
});


// =====================================
// 3. REPLAY BUTTON
// =====================================

document.getElementById('replay').addEventListener('click', () => {
  scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  fireworks();
});


// =====================================
// 4. FIREWORKS ANIMATION
// =====================================

const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

let bits = [];
let raf = null;

function size() {
  const d = Math.min(devicePixelRatio || 1, 2);

  canvas.width = innerWidth * d;
  canvas.height = innerHeight * d;

  ctx.setTransform(d, 0, 0, d, 0, 0);
}

addEventListener('resize', size);
size();

function fireworks() {
  const colors = [
    '#f8c5e2',
    '#d8c3ff',
    '#fff0c9',
    '#b7dcff'
  ];

  for (let b = 0; b < 6; b++) {
    const x = innerWidth * (0.15 + Math.random() * 0.7);
    const y = innerHeight * (0.15 + Math.random() * 0.4);

    for (let i = 0; i < 44; i++) {
      const a = 2 * Math.PI * i / 44;
      const v = 1 + Math.random() * 3.5;

      bits.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life: 65,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  if (!raf) draw();
}

function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  bits = bits.filter(p => p.life > 0);

  bits.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.life--;

    ctx.globalAlpha = p.life / 65;
    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, 7);
    ctx.fill();
  });

  ctx.globalAlpha = 1;

  if (bits.length) {
    raf = requestAnimationFrame(draw);
  } else {
    cancelAnimationFrame(raf);
    raf = null;
  }
}


// =====================================
// 5. REAL MP3 BACKGROUND MUSIC
// =====================================

const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

backgroundMusic.volume = 0.85;

musicToggle.setAttribute('aria-pressed', 'false');

musicToggle.addEventListener('click', async () => {

  if (backgroundMusic.paused) {

    try {
      await backgroundMusic.play();

      musicLabel.textContent = 'Pause our little tune';
      musicToggle.setAttribute('aria-pressed', 'true');

    } catch (error) {

      musicLabel.textContent = 'Tap to play again';
      console.error('Music playback failed:', error);

    }

  } else {

    backgroundMusic.pause();

    musicLabel.textContent = 'Play our little tune';
    musicToggle.setAttribute('aria-pressed', 'false');

  }

});

backgroundMusic.addEventListener('play', () => {
  musicLabel.textContent = 'Pause our little tune';
  musicToggle.setAttribute('aria-pressed', 'true');
});

backgroundMusic.addEventListener('pause', () => {
  musicLabel.textContent = 'Play our little tune';
  musicToggle.setAttribute('aria-pressed', 'false');
});

backgroundMusic.addEventListener('error', () => {
  musicLabel.textContent = 'Music file unavailable';
  console.error('Could not load music.mp3');
});
