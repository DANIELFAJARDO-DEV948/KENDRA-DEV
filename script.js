// ==========================================
// 1. CARTA INCLUIDA EN EL CÓDIGO
// ==========================================
const LETTER = {
  heading: "Para ti, bajo esta noche estrellada ✨",
  paragraphs: [
    "Quise hacerte este pequeño reproductor con calma, cuidando cada detalle y cada canción.",
    "Cada melodía tiene su propio color y su propio momento, igual que las pláticas y los ratos contigo.",
    "Abre la música que más te guste, relájate y disfruta este detalle hecho especialmente para ti."
  ],
  signature: "Con mucho cariño 🌙"
};

// ==========================================
// 2. CANCIONES (carpeta ./music/ y ./img/)
// Cada canción tiene su propio color al sonar
// ==========================================
const SONGS = [
  {
    title: "Reyna Pepiada",
    mood: "Por tus besos mataria",
    src: "./music/alv.mp3",
    cover: "./img/alv.png",
    color: "#60a5fa" // Azul cielo
  },
  {
    title: "Amor de siempre",
    mood: "Tu eres mi sueño",
    src: "./music/cuco.mp3",
    cover: "./img/cuco.png",
    color: "#fb248f" // Dorado cálido
  },
  {
    title: "Stand by me",
    mood: "Solo quedate a mi lado",
    src: "./music/que.mp3",
    cover: "./img/que.png",
    color: "#f5f0fae8" // Lila nocturno
  },
  {
    title: "Lo que siento",
    mood: "Esto y mas siento por ti",
    src: "./music/loque.mp3",
    cover: "./img/loque.png",
    color: "#a031c2" // Verde menta
  },
   {
    title: "Come back",
    mood: "Dejame ser tu tonto",
    src: "./music/come.mp3",
    cover: "./img/come.png",
    color: "#33b85b" // Verde menta
  },
  {
    title: "Can't help falling in love",
    mood: "No puedo evitar enamorarme de ti",
    src: "./music/elvi.mp3",
    cover: "./img/elvi.png",
    color: "#c2da3c" // Verde menta
  },
   {
    title: "Can't Take My Eyes Off You",
    mood: "No puedo dejar de mirarte",
    src: "./music/eyes.mp3",
    cover: "./img/eyes.png",
    color: "#08bdeb" // Verde menta
  },
  {
    title: "Risk it all ",
    mood: "No hay nada que no haria por ti",
    src: "./music/bru.mp3",
    cover: "./img/bru.png",
    color: "#fa0e0e" // Verde menta
  },
  {
    title: "Enculado ",
    mood: "Ninguna brilla tanto como tu",
    src: "./music/yuku.mp3",
    cover: "./img/yuku.png",
    color: "#0e3b0a" // Verde menta
  },
   {
    title: "Melting",
    mood: "Tienes unos ojos que parecen perlas brillantes",
    src: "./music/kali.mp3",
    cover: "./img/kali.png",
    color: "#f5a209" // Verde menta
  },
   {
    title: "put your head on my shoulder",
    mood: "Recarga tu cabeza en mi hombro",
    src: "./music/put.mp3",
    cover: "./img/put.png",
    color: "#5f00f7af" // Verde menta
  },
    {
    title: "¿Hasta Dónde Te Quiero?",
    mood: "Hasta donde tus ojos no ven",
    src: "./music/hasta.mp3",
    cover: "./img/hasta.png",
    color: "rgb(170, 34, 34)" // Verde menta
  }
];

// Referencias DOM
const starrySky = document.getElementById("starrySky");
const audioEl = document.getElementById("audioEl");
const songTitle = document.getElementById("songTitle");
const songMood = document.getElementById("songMood");
const bgArtwork = document.getElementById("bgArtwork");
const vinylDisc = document.getElementById("vinylDisc");
const vinylCover = document.getElementById("vinylCover");
const tracklistEl = document.getElementById("tracklist");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const seekBar = document.getElementById("seekBar");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");

const openLetterBtn = document.getElementById("openLetterBtn");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const letterModal = document.getElementById("letterModal");
const letterHeading = document.getElementById("letterHeading");
const letterContent = document.getElementById("letterContent");

let currentIndex = 0;

// Crear pequeñas estrellas en el fondo azul
function createStars(count = 65) {
  starrySky.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";
    const size = Math.random() * 2.6 + 1.2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.setProperty("--dur", `${(Math.random() * 3.5 + 2.5).toFixed(1)}s`);
    star.style.animationDelay = `${(Math.random() * 4).toFixed(1)}s`;
    starrySky.appendChild(star);
  }
}

// Cargar carta
function setupLetter() {
  letterHeading.textContent = LETTER.heading;
  letterContent.innerHTML = "";

  LETTER.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterContent.appendChild(p);
  });

  if (LETTER.signature) {
    const sign = document.createElement("p");
    sign.className = "letter-sign";
    sign.textContent = LETTER.signature;
    letterContent.appendChild(sign);
  }
}

// Renderizar lista de canciones
function renderTracklist() {
  tracklistEl.innerHTML = "";
  SONGS.forEach((song, idx) => {
    const li = document.createElement("li");
    li.className = `track-item ${idx === currentIndex ? "active" : ""}`;
    li.innerHTML = `
      <span>${idx + 1}. ${song.title}</span>
      <span class="track-dot" style="background:${song.color}; box-shadow:0 0 8px ${song.color};"></span>
    `;
    li.addEventListener("click", () => {
      loadSong(idx, true);
    });
    tracklistEl.appendChild(li);
  });
}

// Cargar canción y aplicar su color
function loadSong(index, autoPlay = false) {
  const song = SONGS[index];
  if (!song) return;

  currentIndex = index;
  document.documentElement.style.setProperty("--song-color", song.color);

  songTitle.textContent = song.title;
  songMood.textContent = song.mood;
  vinylCover.src = song.cover;
  bgArtwork.style.backgroundImage = `url('${song.cover}')`;
  audioEl.src = song.src;

  renderTracklist();

  if (autoPlay) {
    playCurrent();
  } else {
    pauseCurrent();
  }
}

function playCurrent() {
  audioEl.play()
    .then(() => {
      vinylDisc.classList.add("spinning");
      playBtn.textContent = "⏸";
    })
    .catch(() => {
      vinylDisc.classList.remove("spinning");
      playBtn.textContent = "▶";
    });
}

function pauseCurrent() {
  audioEl.pause();
  vinylDisc.classList.remove("spinning");
  playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
  if (audioEl.paused) {
    playCurrent();
  } else {
    pauseCurrent();
  }
});

prevBtn.addEventListener("click", () => {
  const prev = (currentIndex - 1 + SONGS.length) % SONGS.length;
  loadSong(prev, !audioEl.paused);
});

nextBtn.addEventListener("click", () => {
  const next = (currentIndex + 1) % SONGS.length;
  loadSong(next, !audioEl.paused);
});

function formatTime(sec) {
  if (isNaN(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

audioEl.addEventListener("timeupdate", () => {
  if (audioEl.duration) {
    seekBar.value = (audioEl.currentTime / audioEl.duration) * 100;
    currentTimeEl.textContent = formatTime(audioEl.currentTime);
    totalTimeEl.textContent = formatTime(audioEl.duration);
  }
});

seekBar.addEventListener("input", () => {
  if (audioEl.duration) {
    audioEl.currentTime = (seekBar.value / 100) * audioEl.duration;
  }
});

audioEl.addEventListener("ended", () => {
  const next = (currentIndex + 1) % SONGS.length;
  loadSong(next, true);
});

// Abrir / cerrar carta
openLetterBtn.addEventListener("click", () => {
  letterModal.classList.add("open");
  letterModal.setAttribute("aria-hidden", "false");
});

closeLetterBtn.addEventListener("click", () => {
  letterModal.classList.remove("open");
  letterModal.setAttribute("aria-hidden", "true");
});

letterModal.addEventListener("click", (e) => {
  if (e.target === letterModal) {
    letterModal.classList.remove("open");
    letterModal.setAttribute("aria-hidden", "true");
  }
});

// Inicializar
createStars(65);
setupLetter();
loadSong(0, false);