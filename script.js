const playlists = [
  {
    id: 'nightPulse',
    title: 'Night Pulse',
    tag: '夜光律动',
    description: '霓虹反射的节拍，带你穿越 2AM 的高架桥。',
    tracks: ['City Runway · Yijun', 'Caffeine Bloom · Nova', 'Pink Static · Atria'],
    cover:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
    audio:
      'https://cdn.pixabay.com/download/audio/2023/03/24/audio_ce1fbcdd25.mp3?filename=in-the-city-141900.mp3',
  },
  {
    id: 'dawnLetters',
    title: 'Dawn Letters',
    tag: '晨光情书',
    description: '恍惚清醒的第一缕阳光，给灵魂写的一封信。',
    tracks: ['Warm Steps · Nyra', 'Letters to Self · 9th Cloud', 'Daybreak Whisper · Leona'],
    cover:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
    audio:
      'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c77d73c22c.mp3?filename=in-the-sunlight-13981.mp3',
  },
  {
    id: 'weightlessTea',
    title: 'Weightless Tea Room',
    tag: '失重茶室',
    description: '雨天靠窗的爵士与 Lo-Fi，心跳慢半拍。',
    tracks: ['Steam Notes · Qinyu', 'Paper Lanterns · Moira', 'Sepia Sips · Yuto'],
    cover:
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=600&q=80',
    audio:
      'https://cdn.pixabay.com/download/audio/2022/10/25/audio_e8f2a97534.mp3?filename=lo-fi-chill-medium-version-12469.mp3',
  },
  {
    id: 'cosmicBloom',
    title: 'Cosmic Bloom',
    tag: '银河花园',
    description: '宇宙尘埃与管弦乐共舞的银河花瓣时刻。',
    tracks: ['Star Garden · Rina', 'Gravity Veil · Cyan', 'Petal Echo · Hikari'],
    cover:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
    audio:
      'https://cdn.pixabay.com/download/audio/2023/02/28/audio_96433736be.mp3?filename=ambient-piano-139796.mp3',
  },
];

const featuredContainer = document.getElementById('featuredPlaylists');
const mixResult = document.getElementById('mixResult');
const mixCards = document.getElementById('mixCards');
const vibeRange = document.getElementById('vibeRange');
const energyRange = document.getElementById('energyRange');
const audioPlayer = document.getElementById('audioPlayer');
const playerTitle = document.getElementById('playerTitle');
const playerDesc = document.getElementById('playerDesc');
const playerTag = document.getElementById('playerTag');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const journalForm = document.getElementById('journalForm');
const journalBoard = document.getElementById('journalBoard');
const contactForm = document.getElementById('contactForm');

let currentIndex = 0;
let journalEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]');

function renderPlaylists() {
  if (!featuredContainer) return;
  featuredContainer.innerHTML = playlists
    .map(
      (item) => `
      <article class="playlist-card">
        <div class="playlist-accent"></div>
        <p class="track-tag">${item.tag}</p>
        <h4>${item.title}</h4>
        <p>${item.description}</p>
        <ul>
          ${item.tracks
            .map((track) => `<li>• ${track}</li>`)
            .join('')}
        </ul>
        <button data-playlist="${item.id}">接管播放器</button>
      </article>
    `
    )
    .join('');
}

function setPlayer(index) {
  const playlist = playlists[index];
  if (!playlist) return;
  currentIndex = index;
  audioPlayer.src = playlist.audio;
  playerTitle.textContent = playlist.title;
  playerDesc.textContent = playlist.description;
  playerTag.textContent = playlist.tag;
  audioPlayer.play().catch(() => {});
}

function updateMixResult() {
  const vibe = Number(vibeRange.value);
  const energy = Number(energyRange.value);
  const vibeLabel =
    vibe > 70 ? '满格闪耀' : vibe > 40 ? '柔光流动' : '月色静谧';
  const energyLabel =
    energy > 70 ? '心跳鼓点' : energy > 35 ? '律动摇摆' : '漂浮慢拍';
  mixResult.textContent = `今晚建议：${vibeLabel} x ${energyLabel} —— 选一张带有 ${vibeLabel} 的封面，再配上 ${energyLabel} 的节奏，就能调出你的私人混音。`;
}

function renderMixCards() {
  const mixes = ['空气桂花 · City Folk', '冷萃电气 · Deep Synth', '橘光汽泡 · Disco House'];
  mixCards.innerHTML = mixes
    .map(
      (mix) => `
      <div class="mixtape-card">
        <h4>${mix}</h4>
        <p>捕捉灵感，加入你的下一支歌单草稿。</p>
      </div>
    `
    )
    .join('');
}

function renderJournal() {
  if (!journalBoard) return;
  if (!journalEntries.length) {
    journalBoard.innerHTML =
      '<p class="mix-result">这里还空无一人，率先留下你的频率吧。</p>';
    return;
  }
  journalBoard.innerHTML = journalEntries
    .map(
      (entry) => `
    <article class="journal-card">
      <h5>${entry.mood}</h5>
      <p>${entry.text}</p>
      <span class="eyebrow">${entry.date}</span>
    </article>
  `
    )
    .join('');
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-playlist]');
  if (!button) return;
  const index = playlists.findIndex((p) => p.id === button.dataset.playlist);
  if (index !== -1) {
    setPlayer(index);
  }
});

document.querySelectorAll('[data-scroll]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.scroll;
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

if (playBtn) {
  playBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
      audioPlayer.play();
      playBtn.textContent = '❚❚';
    } else {
      audioPlayer.pause();
      playBtn.textContent = '▶';
    }
  });
}

prevBtn.addEventListener('click', () => {
  const nextIndex = (currentIndex - 1 + playlists.length) % playlists.length;
  setPlayer(nextIndex);
});

nextBtn.addEventListener('click', () => {
  const nextIndex = (currentIndex + 1) % playlists.length;
  setPlayer(nextIndex);
});

document.getElementById('generateMix').addEventListener('click', updateMixResult);
vibeRange.addEventListener('input', updateMixResult);
energyRange.addEventListener('input', updateMixResult);

journalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const mood = document.getElementById('journalMood').value.trim();
  const text = document.getElementById('journalText').value.trim();
  if (!mood || !text) return;
  const entry = {
    mood,
    text,
    date: new Date().toLocaleString('zh-CN', { hour12: false }),
  };
  journalEntries = [entry, ...journalEntries].slice(0, 6);
  localStorage.setItem('journalEntries', JSON.stringify(journalEntries));
  journalForm.reset();
  renderJournal();
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  contactForm.reset();
  alert('暗号收到，等我在下一期推送中与你相见。');
});

renderPlaylists();
renderMixCards();
renderJournal();
updateMixResult();
setPlayer(0);

