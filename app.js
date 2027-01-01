const music = new Audio();
const MUSIC_DATA = window.MUSIC_DATA;
const albumsRoot = document.getElementById('albumsRoot');
const playlistsView = document.getElementById('playlistsView');
const aboutView = document.getElementById('aboutView');
const musicView = document.getElementById('musicView');
const insertOverlay = document.getElementById('insertOverlay');
const insertLyrics = document.getElementById('insertLyrics');
const insertMeaning = document.getElementById('insertMeaning');
const insertTitle = document.getElementById('insertTitle');
const insertSub = document.getElementById('insertSub');
const insertArt = document.getElementById('insertArt');
const playerTitle = document.getElementById('playerTitle');
const playerSub = document.getElementById('playerSub');
const playerArt = document.getElementById('playerArt');
const playerTime = document.getElementById('playerTime');
const playIcon = document.getElementById('playIcon');
const progressFill = document.getElementById('progressFill');
const seekInput = document.getElementById('seekInput');
const volInput = document.getElementById('volInput');
const volFill = document.getElementById('volFill');

const songs = [];
let currentSong = null;
let currentIndex = -1;
let isSeeking = false;
let lastFrame = 0;
const railOffsets = [];

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const formatTime = seconds => {
  if (!Number.isFinite(seconds)) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
};

function flattenSongs() {
  MUSIC_DATA.albums.forEach((album, albumIndex) => {
    album.songs.forEach((song, songIndex) => {
      songs.push({ ...song, album, albumIndex, songIndex, id: songs.length });
    });
  });
}

function createAlbumStage(album, albumIndex) {
  const section = document.createElement('section');
  section.className = 'album-scroll';
  section.id = `album-${albumIndex}`;
  section.dataset.idx = albumIndex;
  section.style.setProperty('--album-color', album.color);
  section.style.height = `${Math.max(260, album.songs.length * 34 + 72)}vh`;

  const stage = document.createElement('div');
  stage.className = 'album-stage';
  stage.innerHTML = `
    <video class="stage-video" muted playsinline autoplay loop preload="metadata" poster="${album.poster}" aria-hidden="true">
      <source src="${album.video}" type="video/mp4">
    </video>
    <div class="stage-veil"></div>
    <div class="stage-upper">
      <div class="stage-header">
        <div class="stage-marker">
          <span class="stage-num">${album.num}</span><span class="stage-slash">/</span>
          <span class="stage-name-mini">${album.name}</span>
          <span class="stage-duration">${album.duration}</span>
        </div>
        <h2 class="stage-title">${album.name}</h2>
        <p class="stage-tagline">${album.tagline}</p>
      </div>
      <div class="stage-vinyl-group" data-album-group="${albumIndex}">
        <div class="vinyl-wrap"><div class="vinyl-disc">
          <div class="vinyl-label"><img src="${album.poster}" alt=""></div>
          <div class="vinyl-spindle"></div>
        </div></div>
        <img class="cover-sleeve" src="${album.poster}" alt="${album.name} cover">
      </div>
    </div>
    <div class="stage-lower">
      <div class="rail-viewport"><div class="song-rail" id="rail-${albumIndex}"></div></div>
    </div>
  `;

  const rail = stage.querySelector('.song-rail');
  album.songs.forEach((song, songIndex) => {
    const item = document.createElement('div');
    item.className = 'rail-item';
    item.dataset.songId = songs.find(s => s.slug === song.slug)?.id ?? '';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.innerHTML = `
      <div class="rail-top"><span class="rail-num">${String(songIndex + 1).padStart(2, '0')}</span>
        <span class="rail-play-pill">play <span aria-hidden="true">↗</span></span></div>
      <div class="rail-title">${song.title}</div>
      <div class="rail-lyric">${song.lyric || ''}</div>
    `;
    const play = () => playSong(songs.find(s => s.slug === song.slug));
    item.addEventListener('click', play);
    item.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); play(); }
    });
    rail.appendChild(item);
  });
  section.appendChild(stage);
  albumsRoot.appendChild(section);
}

async function loadText(path, fallback) {
  try {
    const response = await fetch(path);
    if (response.ok) return (await response.text()).trim().replace(/\n/g, '<br>');
  } catch (error) {
    console.warn(`Unable to load ${path}`, error);
  }
  return fallback;
}

function setPlayIcon(playing) {
  playIcon.innerHTML = playing
    ? '<rect x="2" y="1" width="2.2" height="10"/><rect x="7.8" y="1" width="2.2" height="10"/>'
    : '<polygon points="2,1 11,6 2,11"/>';
}

function updatePlayingState() {
  document.querySelectorAll('.rail-item').forEach(item => {
    const isPlaying = currentSong && Number(item.dataset.songId) === currentSong.id && !music.paused;
    item.classList.toggle('is-playing', isPlaying);
  });
  document.querySelectorAll('[data-album-group]').forEach(group => {
    const isPlaying = currentSong && Number(group.dataset.albumGroup) === currentSong.albumIndex && !music.paused;
    group.classList.toggle('is-playing', isPlaying);
  });
  setPlayIcon(!music.paused);
}

function playSong(song) {
  if (!song) return;
  currentSong = song;
  currentIndex = song.id;
  music.pause();
  music.src = new URL(`audio/${encodeURIComponent(song.audioFile)}`, document.baseURI).href;
  music.load();
  playerTitle.textContent = song.title;
  playerSub.textContent = `${song.album.name} · scene ${String(song.songIndex + 1).padStart(2, '0')}`;
  playerArt.src = song.album.poster;
  updatePlayingState();
  music.play().catch(error => {
    console.warn('Playback was blocked:', error);
    playerSub.textContent = 'Press play to start this track';
  });
}

function togglePlayback() {
  if (!currentSong) return playSong(songs[0]);
  if (music.paused) music.play().catch(() => {});
  else music.pause();
  updatePlayingState();
}

function stepSong(direction) {
  const next = currentIndex < 0 ? 0 : (currentIndex + direction + songs.length) % songs.length;
  playSong(songs[next]);
}

function openInsert(type) {
  if (!currentSong) {
    insertTitle.textContent = 'Select a song';
    insertSub.textContent = 'Play something first';
    insertLyrics.innerHTML = 'Choose a song to read the lyrics.';
    insertMeaning.innerHTML = 'Choose a song to enter its story.';
  } else {
    insertTitle.textContent = currentSong.title;
    insertSub.textContent = currentSong.album.name;
    insertArt.src = currentSong.album.poster;
    insertLyrics.innerHTML = 'Loading…';
    insertMeaning.innerHTML = 'Loading…';
    Promise.all([
      loadText(`lyrics/${currentSong.slug}.txt`, 'Lyrics not available.'),
      loadText(`Meanings/${currentSong.slug}.txt`, 'Story not available.')
    ]).then(([lyrics, meaning]) => {
      insertLyrics.innerHTML = lyrics;
      insertMeaning.innerHTML = meaning;
    });
  }
  insertOverlay.classList.add('is-open');
  insertOverlay.setAttribute('aria-hidden', 'false');
  document.querySelectorAll('.insert-tab').forEach(tab => tab.classList.toggle('is-active', tab.dataset.insertTab === type));
  document.getElementById('insertColumns').dataset.pane = type;
}

function renderPlaylists() {
  const tapes = document.getElementById('plTapes');
  const tracks = document.getElementById('plTracks');
  const title = document.getElementById('plActiveTitle');
  const count = document.getElementById('plActiveCount');
  const playlists = MUSIC_DATA.playlists || [];
  let active = 0;

  function playPlaylist(index) {
    const playlist = playlists[index];
    if (!playlist) return;
    renderPlaylist(index);
    const firstSong = songs.find(song => song.slug === playlist.slugs[0]);
    if (firstSong) playSong(firstSong);
  }

  function renderPlaylist(index) {
    active = index;
    const playlist = playlists[index];
    title.textContent = playlist.name;
    count.textContent = `${String(playlist.slugs.length).padStart(2, '0')} tracks`;
    tapes.querySelectorAll('.tape-card').forEach((card, i) => card.classList.toggle('is-active', i === index));
    tracks.innerHTML = '';
    playlist.slugs.forEach((slug, i) => {
      const song = songs.find(item => item.slug === slug);
      if (!song) return;
      const row = document.createElement('div');
      row.className = 'pl-row';
      row.style.setProperty('--row-color', playlist.color);
      row.innerHTML = `<span class="pl-row-num">${String(i + 1).padStart(2, '0')}</span><img class="pl-row-art" src="${song.album.poster}" alt=""><div><div class="pl-row-title">${song.title}</div><div class="pl-row-sub">${song.album.name}</div></div>`;
      row.addEventListener('click', () => playSong(song));
      tracks.appendChild(row);
    });
  }

  tapes.innerHTML = '';
  playlists.forEach((playlist, index) => {
    const tape = document.createElement('button');
    tape.type = 'button';
    tape.className = 'tape-card';
    tape.setAttribute('role', 'button');
    tape.setAttribute('tabindex', '0');
    tape.style.setProperty('--tape-color', playlist.color);
    tape.innerHTML = `<span class="tape-top">${playlist.tape}</span><img class="tape-cover" src="${playlist.cover}" alt=""><span class="tape-play">▶&nbsp; play mix</span><span class="tape-name">${playlist.name}</span><span class="tape-mood">${playlist.mood}</span>`;
    tape.addEventListener('click', () => playPlaylist(index));
    tape.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); playPlaylist(index); }
    });
    tapes.appendChild(tape);
  });
  if (playlists.length) renderPlaylist(active);

  document.getElementById('plPlayAllBtn').onclick = () => playPlaylist(active);
}

function showView(view) {
  musicView.hidden = view !== 'music';
  playlistsView.hidden = view !== 'playlists';
  aboutView.hidden = view !== 'about';
  document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.toggle('is-active', tab.id === `${view}Tab`));
}

function updateScroll() {
  const viewport = window.innerHeight;
  document.querySelectorAll('.album-scroll').forEach((section, albumIndex) => {
    const rect = section.getBoundingClientRect();
    const range = Math.max(1, section.offsetHeight - viewport);
    const progress = clamp(-rect.top / range);
    const rail = document.getElementById(`rail-${albumIndex}`);
    const album = MUSIC_DATA.albums[albumIndex];
    const activeFloat = progress * Math.max(0, album.songs.length - 1);
    if (rail) {
      const itemWidth = window.innerWidth < 650 ? Math.min(260, window.innerWidth - 48) : 340;
      const step = itemWidth + 24;
      const maxOffset = Math.max(0, (album.songs.length - 1) * step);
      const manualOffset = clamp(railOffsets[albumIndex] || 0, -maxOffset, 0);
      railOffsets[albumIndex] = manualOffset;
      const displayFloat = clamp(activeFloat - manualOffset / step, 0, album.songs.length - 1);
      const activeIndex = Math.round(displayFloat);
      rail.style.transform = `translateX(${window.innerWidth / 2 - itemWidth / 2 - displayFloat * step}px)`;
      rail.querySelectorAll('.rail-item').forEach((item, index) => {
        const distance = Math.abs(index - displayFloat);
        item.style.opacity = String(Math.max(0.22, 1 - distance * 0.28));
        item.style.transform = `translateY(${Math.min(distance * 12, 28)}px) scale(${Math.max(0.82, 1 - distance * 0.045)})`;
        item.classList.toggle('is-active', index === activeIndex);
      });
    }
    if (rect.top < viewport * 0.55 && rect.bottom > viewport * 0.45) {
      document.body.dataset.album = albumIndex;
      document.querySelectorAll('.nav-chap').forEach(chap => chap.classList.toggle('is-active', Number(chap.dataset.chap) === albumIndex));
    }
  });
}

function bindRailInteraction(viewport, albumIndex) {
  let dragging = false;
  let dragMoved = false;
  let startX = 0;
  let startOffset = 0;

  const getStep = () => (window.innerWidth < 650 ? Math.min(260, window.innerWidth - 48) : 340) + 24;
  const getMaxOffset = () => Math.max(0, (MUSIC_DATA.albums[albumIndex].songs.length - 1) * getStep());
  const setOffset = value => { railOffsets[albumIndex] = clamp(value, -getMaxOffset(), 0); };

  viewport.addEventListener('wheel', event => {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    setOffset((railOffsets[albumIndex] || 0) - delta);
  }, { passive: false });

  viewport.addEventListener('pointerdown', event => {
    dragging = true;
    dragMoved = false;
    startX = event.clientX;
    startOffset = railOffsets[albumIndex] || 0;
  });
  viewport.addEventListener('pointermove', event => {
    if (!dragging) return;
    if (!dragMoved && Math.abs(event.clientX - startX) < 6) return;
    if (!dragMoved) {
      dragMoved = true;
      viewport.setPointerCapture?.(event.pointerId);
      viewport.classList.add('is-dragging');
    }
    setOffset(startOffset + event.clientX - startX);
  });
  const stopDragging = event => {
    if (!dragging) return;
    dragging = false;
    if (dragMoved) viewport.releasePointerCapture?.(event.pointerId);
    viewport.classList.remove('is-dragging');
  };
  viewport.addEventListener('pointerup', stopDragging);
  viewport.addEventListener('pointercancel', stopDragging);
}

function animate(now) {
  if (!lastFrame) lastFrame = now;
  lastFrame = now;
  updateScroll();
  requestAnimationFrame(animate);
}

function init() {
  flattenSongs();
  MUSIC_DATA.albums.forEach(createAlbumStage);
  document.querySelectorAll('.rail-viewport').forEach((viewport, index) => bindRailInteraction(viewport, index));
  renderPlaylists();

  document.getElementById('playBtn').addEventListener('click', togglePlayback);
  document.getElementById('prevBtn').addEventListener('click', () => stepSong(-1));
  document.getElementById('nextBtn').addEventListener('click', () => stepSong(1));
  document.getElementById('openLyricsBtn').addEventListener('click', () => openInsert('lyrics'));
  document.getElementById('openStoryBtn').addEventListener('click', () => openInsert('meaning'));
  document.getElementById('insertClose').addEventListener('click', () => insertOverlay.classList.remove('is-open'));
  insertOverlay.addEventListener('click', event => { if (event.target === insertOverlay) insertOverlay.classList.remove('is-open'); });
  document.querySelectorAll('.insert-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.insert-tab').forEach(item => item.classList.toggle('is-active', item === tab));
    document.getElementById('insertColumns').dataset.pane = tab.dataset.insertTab;
  }));

  document.getElementById('musicTab').addEventListener('click', () => showView('music'));
  document.getElementById('playlistsTab').addEventListener('click', () => showView('playlists'));
  document.getElementById('aboutTab').addEventListener('click', () => showView('about'));
  document.querySelectorAll('.nav-chap').forEach(chap => chap.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById(`album-${chap.dataset.chap}`)?.scrollIntoView({ behavior: 'smooth' });
  }));

  seekInput.addEventListener('pointerdown', () => { isSeeking = true; });
  seekInput.addEventListener('pointerup', () => { isSeeking = false; });
  seekInput.addEventListener('input', () => {
    if (Number.isFinite(music.duration)) music.currentTime = (Number(seekInput.value) / 1000) * music.duration;
  });
  volInput.addEventListener('input', () => {
    music.volume = Number(volInput.value) / 100;
    volFill.style.width = `${volInput.value}%`;
  });
  music.volume = 1;
  music.addEventListener('play', updatePlayingState);
  music.addEventListener('pause', updatePlayingState);
  music.addEventListener('error', () => {
    if (currentSong) playerSub.textContent = 'Audio unavailable for this track';
    updatePlayingState();
  });
  music.addEventListener('ended', () => stepSong(1));
  music.addEventListener('timeupdate', () => {
    if (!Number.isFinite(music.duration)) return;
    const progress = music.currentTime / music.duration;
    if (!isSeeking) seekInput.value = String(Math.round(progress * 1000));
    progressFill.style.width = `${progress * 100}%`;
    playerTime.textContent = `${formatTime(music.currentTime)} / ${formatTime(music.duration)}`;
  });
  window.addEventListener('keydown', event => { if (event.key === 'Escape') insertOverlay.classList.remove('is-open'); });
  requestAnimationFrame(animate);
}

init();
