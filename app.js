// ════════════════════════════════════
//  app2.js — Song Cinema
// ════════════════════════════════════

const OPENING_LINES = {
  'love-you-forever':      'I went too far, I wound your scars',
  'early-morning-talking': 'No, I don\'t need you in the morning',
  'best-wishes':           'You two look so good',
  'cherry-blossom':        'Cherry blossom, smiling in the morning',
  'blade-runner':          'People come here',
  'wes-street':            'I\'ll be down the wes street',
  'can-you':               'Give a paradise',
  'cool-girls':            'Maybe there\'s no cool girls for you',
  'alice-in-love':         'Dreams is a wonderful place to be',
  'honey-boy':             'Honey Boy, I\'m all yours',
  'someday':               'Baby, I will not wake up someday',
  'lonely':                'When you\'re lonely by yourself',
  'tripping-on-acid':      'I\'m spinning in my own world',
  'not-coming-home':       'Sweetie, Daddy\'s not coming home',
  'hands-low':             'Hands low',
  'last-words':            'With my wrist tied on',
  'missing-girl':          'I wonder what my face is like',
  'ozone':                 'Numb at 3AM, dissolving in ozone',
  'pearl':                 'Deserved something more',
  'i-know':                'Your heart is getting tighter',
  'come-on':               'Someone said we were never soulmates',
  'volcano':               'Like a volcano erupting',
  'night-shift':           'Working through the dark alone',
  'stargazing':            'I see the starlight outside',
  'surfin':                'It\'s the life that we dream about',
  'sunbeam':               'You wanna know where I\'m going',
  'broken-heart':          '\'Cuz you\'re the first in forever',
  'iris-city':             'Don\'t be afraid to fall',
  'high-speed-chasing':    'High-speed chasing',
};

const HERO_RAIN_WORDS = [
  'cherry blossom', 'smiling in the morning', 'don\'t leave me alone',
  'the city is red', 'alone in the crowd', 'poems to songs',
  'songs to story', '3AM', 'last words', 'honey boy',
  'stargazing', 'iris city', 'alice in love', 'lonely by yourself',
  'give a paradise', 'blade runner', 'high speed chasing',
];

// ── Audio state ──────────────────────────────────────────────────
const music        = new Audio();
let currentSongSlug = '';
let songs          = [];
let index          = 0;
let isSeeking      = false;

// ── DOM refs ─────────────────────────────────────────────────────
const masterPlay   = document.getElementById('masterPlay');
const posterEl     = document.getElementById('poster_master_play');
const titleEl      = document.getElementById('title');
const titleSubEl   = document.getElementById('titleSub');
const currentStart = document.getElementById('currentStart');
const currentEnd   = document.getElementById('currentEnd');
const seek         = document.getElementById('seek');
const bar2         = document.getElementById('bar2');
const progDot      = document.getElementById('progDot');
const volInput     = document.getElementById('vol');
const volBar       = document.getElementById('vol_bar');
const volIcon      = document.getElementById('vol_icon');
const popup        = document.getElementById('popup');
const popupLabel   = document.getElementById('popupLabel');
const lyricsEl     = document.getElementById('lyricsContainer');

// ── Helpers ──────────────────────────────────────────────────────
function fmt(s) {
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

async function loadText(path) {
  try {
    const r = await fetch(path);
    if (r.ok) return (await r.text()).trim().replace(/\n/g, '<br>');
  } catch {}
  return '';
}

function clamp01(v) { return Math.max(0, Math.min(1, v)); }

// ── Play a song ───────────────────────────────────────────────────
function playSong(entry) {
  currentSongSlug      = entry.slug;
  music.src            = `audio/${entry.audioFile}`;
  posterEl.src         = entry.poster;
  titleEl.textContent  = entry.title;
  const album = MUSIC_DATA.albums.find(item => item.id === entry.albumId);
  const scene = album ? album.songs.findIndex(song => song.slug === entry.slug) + 1 : 0;
  titleSubEl.textContent = album && scene
    ? `${album.name} · scene ${String(scene).padStart(2, '0')}`
    : entry.subtitle;
  music.play();
  masterPlay.innerHTML = '<i class="bi bi-pause-fill"></i>';
  document.querySelectorAll('.vinyl-disc').forEach(d => d.classList.add('spinning'));
  syncPlayStates();
}

function syncPlayStates() {
  const playing = !music.paused;
  document.querySelectorAll('.st-card').forEach(el => {
    const isThis = el.dataset.slug === currentSongSlug;
    el.classList.toggle('playing', isThis && playing);
    const btn = el.querySelector('.stc-play-btn');
    if (btn) btn.innerHTML = (isThis && playing)
      ? '<i class="bi bi-pause-fill"></i>'
      : '<i class="bi bi-play-fill"></i>';
  });
  document.querySelectorAll('.vinyl-disc').forEach(d => {
    d.classList.toggle('spinning', playing);
  });
}

// ── Master play/pause ─────────────────────────────────────────────
masterPlay.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    masterPlay.innerHTML = '<i class="bi bi-pause-fill"></i>';
  } else {
    music.pause();
    masterPlay.innerHTML = '<i class="bi bi-play-fill"></i>';
  }
  syncPlayStates();
});

// ── Progress ──────────────────────────────────────────────────────
seek.addEventListener('mousedown',  () => { isSeeking = true; });
seek.addEventListener('mouseup',    () => { isSeeking = false; });
seek.addEventListener('touchstart', () => { isSeeking = true; });
seek.addEventListener('touchend',   () => { isSeeking = false; });
seek.addEventListener('input', () => {
  if (!isNaN(music.duration) && music.duration > 0) {
    music.currentTime = (seek.value / 100) * music.duration;
    bar2.style.width  = seek.value + '%';
    progDot.style.left = seek.value + '%';
  }
});

music.addEventListener('timeupdate', () => {
  const dur = music.duration;
  if (isNaN(dur) || dur === 0) return;
  currentEnd.textContent   = fmt(dur);
  currentStart.textContent = fmt(music.currentTime);
  if (!isSeeking) {
    const pct = (music.currentTime / dur) * 100;
    seek.value         = pct;
    bar2.style.width   = pct + '%';
    progDot.style.left = pct + '%';
  }
});

music.addEventListener('ended', () => {
  index = index >= songs.length ? 1 : index + 1;
  const s = songs[index - 1];
  if (s) playSong(s);
});

music.addEventListener('pause', syncPlayStates);
music.addEventListener('play',  syncPlayStates);

// ── Volume ────────────────────────────────────────────────────────
music.volume = 1;
volInput.value = 100;
volBar.style.width = '100%';

volInput.addEventListener('input', () => {
  const v = volInput.value;
  volBar.style.width = v + '%';
  music.volume = v / 100;
  volIcon.className = v == 0 ? 'bi bi-volume-mute-fill'
    : v > 50 ? 'bi bi-volume-up-fill'
    : 'bi bi-volume-down-fill';
});

// ── Back / Next ───────────────────────────────────────────────────
document.getElementById('back').addEventListener('click', () => {
  index = index <= 1 ? songs.length : index - 1;
  playSong(songs[index - 1]);
});

document.getElementById('next').addEventListener('click', () => {
  index = index >= songs.length ? 1 : index + 1;
  playSong(songs[index - 1]);
});

// ── Hero play ─────────────────────────────────────────────────────
document.getElementById('playy').addEventListener('click', () => {
  if (index === 0 && songs.length > 0) {
    index = 1; playSong(songs[0]);
  } else if (!music.paused) {
    music.pause();
    masterPlay.innerHTML = '<i class="bi bi-play-fill"></i>';
  } else {
    music.play();
    masterPlay.innerHTML = '<i class="bi bi-pause-fill"></i>';
  }
  syncPlayStates();
});

// ── Popup ─────────────────────────────────────────────────────────
async function openPopup(type) {
  if (!currentSongSlug) {
    lyricsEl.innerHTML = '<span style="opacity:.35;font-style:italic">Play a song first.</span>';
    popupLabel.textContent = type === 'lyrics' ? 'Lyrics' : 'About This Song';
    popup.classList.add('open');
    return;
  }
  const path = type === 'lyrics'
    ? `lyrics/${currentSongSlug}.txt`
    : `Meanings/${currentSongSlug}.txt`;
  popupLabel.textContent = type === 'lyrics' ? 'Lyrics' : 'About This Song';
  lyricsEl.innerHTML = '<span style="opacity:.35;font-style:italic">Loading...</span>';
  popup.classList.add('open');
  const text = await loadText(path);
  lyricsEl.innerHTML = text || (type === 'lyrics' ? 'Lyrics not available.' : 'Meaning not available.');
}

document.getElementById('lyricsButton').addEventListener('click',       () => openPopup('lyrics'));
document.getElementById('songsButton').addEventListener('click',        () => openPopup('meaning'));
document.getElementById('lyricsButtonMobile').addEventListener('click', () => openPopup('lyrics'));
document.getElementById('songsButtonMobile').addEventListener('click',  () => openPopup('meaning'));
document.getElementById('exitButton').addEventListener('click',  () => popup.classList.remove('open'));
popup.addEventListener('click', e => { if (e.target === popup) popup.classList.remove('open'); });

// ── Tabs ──────────────────────────────────────────────────────────
document.getElementById('musicTab').addEventListener('click', function () {
  document.getElementById('musicContent').style.display = '';
  document.getElementById('aboutMeContent').style.display = 'none';
  this.classList.add('active');
  document.getElementById('aboutTab').classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('aboutTab').addEventListener('click', function () {
  document.getElementById('musicContent').style.display = 'none';
  document.getElementById('aboutMeContent').style.display = '';
  this.classList.add('active');
  document.getElementById('musicTab').classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ════════════════════════════════════
//  CANVAS + RAF ANIMATION
// ════════════════════════════════════

const canvas = document.getElementById('bg');
const ctx    = canvas.getContext('2d');

let cw = 0, ch = 0;
let scrollY_current = 0, scrollY_target = 0;
let lastFrame = 0, timeAcc = 0;

// Stars
const stars = Array.from({ length: 180 }, () => {
  const band = Math.random();
  const near = band > 0.82;
  const mid  = band > 0.5 && !near;
  return {
    x: Math.random(), y: Math.random(), px: 0, py: 0,
    r: near ? 1.1 + Math.random() * 0.7 : mid ? 0.45 + Math.random() * 0.55 : 0.25 + Math.random() * 0.35,
    b: near ? 0.6 + Math.random() * 0.35 : mid ? 0.3 + Math.random() * 0.4 : 0.12 + Math.random() * 0.25,
    ts: 0.5 + Math.random() * 2.2,
    to: Math.random() * Math.PI * 2,
    d: near ? 0.09 + Math.random() * 0.05 : mid ? 0.04 + Math.random() * 0.03 : 0.012 + Math.random() * 0.015,
  };
});

// Embers (upward drifting particles)
const embers = Array.from({ length: 18 }, () => spawnEmber());

function spawnEmber() {
  return {
    x: Math.random() * (cw || window.innerWidth),
    y: (ch || window.innerHeight) + Math.random() * 60,
    vy: -(0.25 + Math.random() * 0.6),
    vx: (Math.random() - 0.5) * 0.18,
    r:  0.7 + Math.random() * 1.1,
    life: 1,
    maxLife: 1,
    speed: 0.8 + Math.random() * 0.4,
  };
}

function resize() {
  cw = canvas.width  = window.innerWidth;
  ch = canvas.height = window.innerHeight;
  stars.forEach(s => { s.px = s.x * cw; s.py = s.y * ch; });
}

window.addEventListener('resize', resize);
resize();
window.addEventListener('scroll', () => { scrollY_target = window.scrollY; }, { passive: true });

// Album section data (filled in init)
const albumSects = [];

function getAlbumNebulaColor(albumIdx) {
  if (albumIdx === 0) return [196, 120, 70];
  if (albumIdx === 1) return [160, 28, 28];
  return [48, 88, 210];
}

function drawBackground(time) {
  ctx.clearRect(0, 0, cw, ch);

  // Determine which album's nebula color to use based on visible sections
  let r = 120, g = 80, b = 40, na = 0.07;
  let dominated = false;
  for (let i = 0; i < albumSects.length; i++) {
    const sect = albumSects[i];
    if (!sect.el) continue;
    const rect = sect.el.getBoundingClientRect();
    const vis = clamp01(1 - Math.abs(rect.top + rect.height / 2 - ch / 2) / (ch * 0.8));
    if (vis > 0.05) {
      const c = getAlbumNebulaColor(i);
      r = r + (c[0] - r) * vis * 0.7;
      g = g + (c[1] - g) * vis * 0.7;
      b = b + (c[2] - b) * vis * 0.7;
      na = 0.07 + vis * 0.04;
      dominated = true;
    }
  }

  // Nebula glow
  const mx = cw * 0.45, my = ch * 0.45;
  const grd = ctx.createRadialGradient(mx, my, 0, mx, my, cw * 0.7);
  grd.addColorStop(0, `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${na * 0.7})`);
  grd.addColorStop(0.5, `rgba(10,6,2,${na * 0.3})`);
  grd.addColorStop(1, 'transparent');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, cw, ch);

  // Stars
  for (const s of stars) {
    const alpha = s.b * (0.3 + 0.7 * (Math.sin(time * s.ts + s.to) * 0.5 + 0.5));
    if (alpha < 0.03) continue;
    let py = (s.py - scrollY_current * s.d) % ch;
    if (py < 0) py += ch;
    ctx.beginPath();
    ctx.arc(s.px, py, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,228,180,${alpha})`;
    ctx.fill();
  }

  // Embers
  for (const e of embers) {
    const a = e.life * 0.55;
    if (a < 0.02) continue;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${Math.round(r)},${Math.round(g * 0.7)},${Math.round(b * 0.4)},${a})`;
    ctx.fill();
  }
}

function updateEmbers(dt) {
  for (const e of embers) {
    e.x   += e.vx * e.speed;
    e.y   += e.vy * e.speed;
    e.life -= dt * 0.12;
    if (e.life <= 0 || e.y < -20) {
      Object.assign(e, spawnEmber());
      e.x = Math.random() * cw;
    }
  }
}

// ── Per-album horizontal scrub update ──────────────────────────────
const CARD_W    = 140;
const CARD_GAP  = 22;
const CARD_STEP = CARD_W + CARD_GAP;

let lastActiveIdx = [-1, -1, -1];

function renderChapter(album, index) {
  const intro = document.getElementById(`chapterIntro${index}`);
  const exit = document.getElementById(`chapterExit${index}`);
  if (intro) {
    intro.innerHTML = `
      <span class="chapter-intro-index">chapter ${album.act} &nbsp;/&nbsp; ${album.name}</span>
      <h2>${album.chapterTitle}</h2>
      <p>${album.premise}</p>
      <span class="chapter-setting">${album.setting}</span>
    `;
  }
  if (exit) exit.textContent = album.closing;
}

function updateAlbum(i, rect) {
  const sect = albumSects[i];
  if (!sect || !sect.el) return;

  const scrollRange = sect.el.offsetHeight - ch;
  if (scrollRange <= 0) return;

  const scrolled    = -rect.top;
  const tAlbum      = clamp01(scrolled / scrollRange);
  const nSongs      = sect.songs.length;
  const activeFloat = tAlbum * (nSongs - 1);
  const activeIdx   = Math.round(activeFloat);
  const mobile      = cw < 600;
  const cardW       = mobile ? 130 : CARD_W;
  const step        = cardW + CARD_GAP;

  // The chapter card opens the act; the closing note appears as the listener leaves it.
  const chapterIntro = document.getElementById(`chapterIntro${i}`);
  if (chapterIntro) {
    const introOpacity = clamp01(1 - tAlbum / 0.2);
    chapterIntro.style.opacity = introOpacity;
    chapterIntro.style.transform = `translateY(${18 * (1 - introOpacity)}px)`;
  }
  const chapterExit = document.getElementById(`chapterExit${i}`);
  if (chapterExit) {
    const exitOpacity = clamp01((tAlbum - 0.78) / 0.18);
    chapterExit.style.opacity = exitOpacity;
    chapterExit.style.transform = `translateY(${16 * (1 - exitOpacity)}px)`;
  }

  // Strip progress
  const spFill = document.getElementById(`spFill${i}`);
  if (spFill) spFill.style.setProperty('--progress', (tAlbum * 100) + '%');
  const spLabel = document.getElementById(`spLabel${i}`);
  if (spLabel) spLabel.textContent =
    `${String(activeIdx + 1).padStart(2,'0')} / ${String(nSongs).padStart(2,'0')}`;

  // Horizontal scrub — center active card in viewport
  const strip = document.getElementById(`strip${i}`);
  if (strip) {
    const centerX = cw / 2 - cardW / 2;
    const trackX  = centerX - activeFloat * step;
    strip.style.transform = `translateX(${trackX}px)`;

    strip.querySelectorAll('.st-card').forEach((card, ci) => {
      const offset  = ci - activeFloat;
      const absOff  = Math.abs(offset);
      const liftY   = Math.min(absOff * 14, 32);
      const scale   = Math.max(0.8, 1 - absOff * 0.065);
      const opacity = Math.max(0.2, 1 - absOff * 0.28);
      card.style.transform = `translateY(${liftY}px) scale(${scale})`;
      card.style.opacity   = opacity;
      const isActive = ci === activeIdx;
      if (card.classList.contains('active') !== isActive)
        card.classList.toggle('active', isActive);
    });
  }

  // Lyric ghost — fade out/swap/fade in when song changes
  if (activeIdx !== lastActiveIdx[i]) {
    lastActiveIdx[i] = activeIdx;
    const slug    = sect.songs[activeIdx]?.slug;
    const ghostEl = document.getElementById(`lyricGhost${i}`);
    if (ghostEl && slug) {
      let textEl = ghostEl.querySelector('.lyric-ghost-text');
      if (!textEl) {
        textEl = document.createElement('div');
        textEl.className = 'lyric-ghost-text';
        ghostEl.appendChild(textEl);
      }
      textEl.style.transition = 'opacity 0.25s ease';
      textEl.style.opacity = '0';
      setTimeout(() => {
        textEl.textContent = OPENING_LINES[slug] || '';
        textEl.style.transition = 'opacity 0.9s ease';
        textEl.style.opacity = '0.065';
      }, 280);
    }
  }

  // Cover + vinyl: gentle float + parallax
  const coverSide = document.getElementById(`coverCard${i}`);
  if (coverSide) {
    const floatY    = Math.sin(timeAcc * 0.38 + i * 1.1) * 7;
    const parallaxY = (tAlbum - 0.5) * -28;
    coverSide.style.transform = `translateY(calc(-50% + ${parallaxY + floatY}px))`;
  }

  if (i === 0 || i === 2) return; // no artBg img for albums with video backgrounds

  // Album 1: photo background — slow Ken Burns pan
  const artBg = document.getElementById(`artBg${i}`);
  if (artBg) {
    const img = artBg.querySelector('img');
    if (img) {
      const panY = (tAlbum - 0.5) * -35;
      const zoom = 1.1 + tAlbum * 0.04;
      img.style.transform = `scale(${zoom}) translateY(${panY}px)`;
    }
  }
}

// ── Main RAF loop ─────────────────────────────────────────────────
function animate(now) {
  if (!lastFrame) lastFrame = now;
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  timeAcc  += dt;

  // Smooth scroll
  scrollY_current += (scrollY_target - scrollY_current) * 0.12;

  // Canvas
  drawBackground(timeAcc);
  updateEmbers(dt);

  // Albums
  for (let i = 0; i < albumSects.length; i++) {
    const el = albumSects[i].el;
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    const inView = rect.bottom > 0 && rect.top < ch;
    if (inView) updateAlbum(i, rect);
  }

  requestAnimationFrame(animate);
}

// ── Hero lyric rain ───────────────────────────────────────────────
function initHeroRain() {
  const rainEl = document.getElementById('heroRain');
  if (!rainEl) return;

  const words = [];
  const NUM = 12;

  for (let i = 0; i < NUM; i++) {
    const el = document.createElement('div');
    el.className = 'rain-word';
    el.textContent = HERO_RAIN_WORDS[Math.floor(Math.random() * HERO_RAIN_WORDS.length)];
    const size = 10 + Math.random() * 10;
    el.style.cssText = `
      left: ${5 + Math.random() * 88}%;
      bottom: ${-20 + Math.random() * 110}%;
      font-size: ${size}px;
      opacity: ${0.02 + Math.random() * 0.07};
      animation: rainRise ${8 + Math.random() * 10}s ${Math.random() * 6}s linear infinite;
    `;
    rainEl.appendChild(el);
    words.push(el);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes rainRise {
      from { transform: translateY(0); opacity: 0; }
      10%  { opacity: var(--op, 0.05); }
      90%  { opacity: var(--op, 0.05); }
      to   { transform: translateY(-120vh); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ── INIT ──────────────────────────────────────────────────────────
function init() {
  let songId = 1;
  for (const album of MUSIC_DATA.albums) {
    for (const song of album.songs) {
      songs.push({
        id:        songId++,
        slug:      song.slug,
        title:     song.title,
        subtitle:  song.subtitle,
        poster:    album.poster,
        audioFile: song.audioFile,
        albumId:   album.id,
      });
    }
  }

  // Build album sections + horizontal card strips
  MUSIC_DATA.albums.forEach((album, i) => {
    const sectEl = document.getElementById(`albumSect${i}`);
    if (!sectEl) return;

    const nSongs = album.songs.length;
    sectEl.style.height = (nSongs * 50 + 140) + 'vh';

    const stripEl = document.getElementById(`strip${i}`);
    if (!stripEl) return;

    const albumColor = sectEl.style.getPropertyValue('--album-color') ||
      (i === 0 ? '#c4907a' : i === 1 ? '#b83535' : '#4878d4');

    renderChapter(album, i);

    const albumSongs = [];

    album.songs.forEach((song, si) => {
      const entry = songs.find(s => s.slug === song.slug);
      if (!entry) return;

      albumSongs.push({ slug: song.slug, entry });

      const card = document.createElement('div');
      card.className = 'st-card';
      card.dataset.slug = song.slug;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Play ${song.title}`);
      card.style.setProperty('--album-color', albumColor);

      const numStr = String(si + 1).padStart(2, '0');

      card.innerHTML = `
        <div class="stc-frame">
          <img src="${album.poster}" alt="${song.title}" loading="lazy">
          <div class="stc-overlay">
            <button class="stc-play-btn" aria-label="Play ${song.title}"><i class="bi bi-play-fill" aria-hidden="true"></i></button>
          </div>
          <div class="stc-num">${numStr}</div>
        </div>
        <div class="stc-title">${song.title}</div>
        <div class="stc-lyric">${OPENING_LINES[song.slug] || ''}</div>
      `;

      card.querySelector('.stc-play-btn').addEventListener('click', e => {
        e.stopPropagation();
        const isThis = currentSongSlug === song.slug;
        if (isThis && !music.paused) {
          music.pause();
          masterPlay.innerHTML = '<i class="bi bi-play-fill"></i>';
        } else {
          index = entry.id;
          playSong(entry);
        }
        syncPlayStates();
      });

      card.addEventListener('click', () => {
        index = entry.id;
        playSong(entry);
      });

      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          index = entry.id;
          playSong(entry);
        }
      });

      stripEl.appendChild(card);
    });

    albumSects.push({ el: sectEl, songs: albumSongs });
  });

  initHeroRain();
  requestAnimationFrame(animate);
}

init();
