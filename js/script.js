// =========================================================
// ✏️ ZONA EDITABLE: Personaliza tus 8 recuerdos y carta final
// =========================================================
const REGALOS = [
  {
    id: 1,
    etiqueta: "Una preciosa",
    caja: "assets/regalos/regalo1.webp",
    imagen: "assets/img/foto1.webp",
    frase: "Desde pequeña se notaba que serías una niña super linda y con una sonrisa encantadora."
  },
  {
    id: 2,
    etiqueta: "Secreto",
    caja: "assets/regalos/regalo2.webp",
    imagen: "assets/img/foto2.webp",
    frase: "Nuestra primer aventura en secreto con una noche igual de hermosa que tu."
  },
  {
    id: 3,
    etiqueta: "Comida Fav",
    caja: "assets/regalos/regalo3.webp",
    imagen: "assets/img/foto3.webp",
    frase: "Nos encantan los días de gordos y más con una pizza del pequeño cesar, jsjs, te amo."
  },
  {
    id: 4,
    etiqueta: "El amor de tu vida",
    caja: "assets/regalos/regalo4.webp",
    imagen: "assets/img/foto4.webp",
    frase: "Gracias por hacerme feliz cada día, pero en especial en mi cumpleaños (ahora tengo la bara alta para el tuyo, jajaja)."
  },
  {
    id: 5,
    etiqueta: "Un día agotador",
    caja: "assets/regalos/regalo5.webp",
    imagen: "assets/img/foto5.webp",
    frase: "Me encanta la forma en la que iluminas todo a donde vamos. Aún recuerdo que ya no podias caminar un tantito más aunque decias que si, jsjs, te amo preciosa."
  },
  {
    id: 6,
    etiqueta: "Primer fotito juntos",
    caja: "assets/regalos/regalo6.webp",
    imagen: "assets/img/foto6.webp",
    frase: "Definitivamente, Dios se lució contigo."
  },
  {
    id: 7,
    etiqueta: "Bien peinados",
    caja: "assets/regalos/regalo7.webp",
    imagen: "assets/img/foto7.webp",
    frase: "Recuerdo nuestra escapada secreta pero definitivamente nunca olvidaré que no llevabamos nada, jsjsjs. Por muchos más recuerdos y aventuras juntos."
  },
  {
    id: 8,
    etiqueta: "Mi Favorita",
    caja: "assets/regalos/regalo8.webp",
    imagen: "assets/img/foto8.webp",
    frase: "No importa el lugar, mi lugar favorito siempre eres tú. Te amo cariño."
  }
];

const CARTA_FINAL = {
  foto: "assets/img/foto_final.jpg", // Cambia a .webp si la optimizaste
  titulo: "Feliz Navidad, mi amor",
  parrafos: [
    "Si llegaste hasta aquí es porque seguramente ya hasta se te salio una lagrimita, jsjsjs (es broma).",
    "Primeramente agradecido con Dios por haber unido nuestros caminos, en esta pequeña carta quería recordarte lo agradecido que estoy de tenerte en mi vida.", "Cada foto aquí es solo una pequeña muestra de lo feliz que me haces y de lo mucho que admiro la persona que eres.",
    "Deseo que esta Navidad esté llena del amor de Dios y de bendiciones para ti y tu familia, además de que también haya risas, comida, momentos lindos y que podamos seguir coleccionando muchos recuerdos más juntos.",
    "Te amo muchísimo. ¡Feliz Navidad Corazón!"
  ],
  firma: "Con todo mi cariño, Paco"
};

// =========================================================
// ⚙️ LÓGICA DE LA PÁGINA
// =========================================================
const openedGifts = new Set();
let finalUnlocked = false;
let isPlaying = false;

const welcomeScreen = document.getElementById("welcome-screen");
const envelope = document.getElementById("envelope");
const enterBtn = document.getElementById("enter-btn");
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
const giftsGrid = document.getElementById("gifts-grid");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

const finalCard = document.getElementById("final-card");
const finalBadge = document.getElementById("final-badge");
const finalDesc = document.getElementById("final-desc");
const finalGiftBox = document.getElementById("final-gift-box");
const finalLockIcon = document.getElementById("final-lock-icon");

const photoModal = document.getElementById("photo-modal");
const modalImg = document.getElementById("modal-img");
const modalTag = document.getElementById("modal-tag");
const modalPhrase = document.getElementById("modal-phrase");

const letterModal = document.getElementById("letter-modal");
const toast = document.getElementById("toast");

// 1. Abrir sobre al tocar el sello + Arrancar música al instante
enterBtn.addEventListener("click", (e) => {
  createSparkles(e.clientX, e.clientY);

  bgMusic.volume = 0.7;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isPlaying = true;
        musicBtn.classList.add("playing");
        musicIcon.textContent = "🎵";
      })
      .catch((err) => {
        console.error("Error al reproducir assets/audio/cancion.mp3:", err);
        isPlaying = false;
        musicIcon.textContent = "🔇";
      });
  }

  envelope.classList.add("opening");
  setTimeout(() => {
    welcomeScreen.classList.add("fade-out");
    musicBtn.classList.remove("hidden");
  }, 600);
});

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicBtn.classList.remove("playing");
    musicIcon.textContent = "🔇";
  } else {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
      musicIcon.textContent = "🎵";
    });
  }
});

// 2. Generar los 8 Regalitos
function renderGifts() {
  giftsGrid.innerHTML = "";
  REGALOS.forEach((regalo) => {
    const item = document.createElement("div");
    item.className = "gift-item";
    item.dataset.id = regalo.id;

    item.innerHTML = `
      <div class="gift-img-wrap">
        <img src="${regalo.caja}" alt="${regalo.etiqueta}" class="gift-img" loading="lazy" />
      </div>
      <span class="gift-label">${regalo.etiqueta}</span>
      <span class="gift-status">Toca para abrir</span>
    `;

    item.addEventListener("click", (e) => openGift(regalo, item, e));
    giftsGrid.appendChild(item);
  });
}

// 3. Abrir un Regalito
function openGift(regalo, element, event) {
  createSparkles(event.clientX, event.clientY);

  element.classList.add("opening-pop");
  setTimeout(() => element.classList.remove("opening-pop"), 550);

  modalImg.src = regalo.imagen;
  modalImg.alt = regalo.etiqueta;
  modalTag.textContent = regalo.etiqueta;
  modalPhrase.textContent = regalo.frase;
  photoModal.classList.add("active");
  photoModal.setAttribute("aria-hidden", "false");

  if (!openedGifts.has(regalo.id)) {
    openedGifts.add(regalo.id);
    element.classList.add("opened");
    element.querySelector(".gift-img").src = regalo.imagen;
    element.querySelector(".gift-status").textContent = "✦ Ver de nuevo";
    updateProgress();
  }
}

// 4. Progreso y desbloqueo final
function updateProgress() {
  const count = openedGifts.size;
  const total = REGALOS.length;
  progressText.innerHTML = `Has abierto <strong>${count}</strong> de <strong>${total}</strong> regalos`;
  progressFill.style.width = `${(count / total) * 100}%`;

  if (count === total && !finalUnlocked) {
    finalUnlocked = true;
    finalCard.classList.remove("locked");
    finalCard.classList.add("unlocked");
    finalBadge.textContent = "Desbloqueado";
    finalDesc.textContent = "Ya abriste todos los recuerdos. Toca este regalo para leer tu carta.";
    finalLockIcon.textContent = "";
    showToast();
  }
}

function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4500);
}

// 5. Regalo Final (Carta + Fotografía)
finalGiftBox.addEventListener("click", (e) => {
  if (!finalUnlocked) {
    finalCard.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-8px)" },
        { transform: "translateX(8px)" },
        { transform: "translateX(0)" }
      ],
      { duration: 320 }
    );
    return;
  }

  createSparkles(e.clientX, e.clientY);
  document.getElementById("letter-photo").src = CARTA_FINAL.foto;
  document.getElementById("letter-title").textContent = CARTA_FINAL.titulo;
  document.getElementById("letter-body").innerHTML = CARTA_FINAL.parrafos
    .map((p) => `<p>${p}</p>`)
    .join("");
  document.getElementById("letter-sign").textContent = CARTA_FINAL.firma;

  letterModal.classList.add("active");
  letterModal.setAttribute("aria-hidden", "false");
});

// 6. Cerrar Modales
[photoModal, letterModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target.dataset.close === "true") {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    [photoModal, letterModal].forEach((m) => {
      m.classList.remove("active");
      m.setAttribute("aria-hidden", "true");
    });
  }
});

// 7. Chispitas doradas al abrir
function createSparkles(x, y) {
  const colors = ["#f5c26b", "#fde68a", "#ffffff", "#fbbf24"];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    const angle = (Math.PI * 2 * i) / 16;
    const dist = 38 + Math.random() * 52;
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.background = colors[i % colors.length];
    s.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    s.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 750);
  }
}

// 8. Scroll Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 9. Nieve Realista Multicapa
function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");

  const sprite = document.createElement("canvas");
  sprite.width = 32;
  sprite.height = 32;
  const sCtx = sprite.getContext("2d");
  const grad = sCtx.createRadialGradient(16, 16, 1, 16, 16, 16);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.35, "rgba(240, 248, 255, 0.75)");
  grad.addColorStop(0.7, "rgba(220, 235, 255, 0.2)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 32, 32);

  let width, height;
  const flakes = [];
  const FLAKE_COUNT = 115;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < FLAKE_COUNT; i++) {
    const layer = i < 55 ? 0 : i < 95 ? 1 : 2;
    const size =
      layer === 0 ? 3 + Math.random() * 3.5 :
      layer === 1 ? 6 + Math.random() * 5 :
      11 + Math.random() * 8;

    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size,
      speedY: layer === 0 ? 0.35 + Math.random() * 0.45 :
              layer === 1 ? 0.75 + Math.random() * 0.65 :
              1.25 + Math.random() * 0.9,
      swayAmp: layer === 0 ? 0.25 : layer === 1 ? 0.55 : 0.9,
      swayFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      opacity: layer === 0 ? 0.28 + Math.random() * 0.25 :
               layer === 1 ? 0.5 + Math.random() * 0.3 :
               0.55 + Math.random() * 0.35
    });
  }

  let tick = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);
    tick += 1;

    const wind = Math.sin(tick * 0.004) * 0.45;

    for (const f of flakes) {
      f.y += f.speedY;
      f.x += Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp + wind;

      if (f.y > height + f.size) {
        f.y = -f.size;
        f.x = Math.random() * width;
      }
      if (f.x > width + f.size) f.x = -f.size;
      if (f.x < -f.size) f.x = width + f.size;

      ctx.globalAlpha = f.opacity;
      ctx.drawImage(sprite, f.x - f.size / 2, f.y - f.size / 2, f.size, f.size);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  draw();
}

renderGifts();
initSnow();