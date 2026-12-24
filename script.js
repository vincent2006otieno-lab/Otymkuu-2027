
"use strict";

// ====================================
// NEW YEAR DATE
// ====================================

const targetDate = new Date(
  "2027-01-01T00:00:00+03:00"
).getTime();

// ====================================
// PAGE ELEMENTS
// ====================================

const $ = id => document.getElementById(id);

const days = $("days");
const hours = $("hours");
const minutes = $("minutes");
const seconds = $("seconds");

const nameInput = $("name");
const personalBrand = $("personalBrand");
const senderMessage = $("senderMessage");

const surpriseButton = $("surpriseButton");
const greeting = $("greeting");
const lockMessage = $("lockMessage");

const shareLinkInput = $("shareLink");
const whatsappButton = $("whatsappButton");
const copyButton = $("copyButton");
const shareStatus = $("shareStatus");

const previewButton = $("previewButton");
const previewOverlay = $("previewOverlay");
const previewHeading = $("previewHeading");
const previewCountdown = $("previewCountdown");
const previewLock = $("previewLock");
const previewShare = $("previewShare");
const closePreview = $("closePreview");

const midnight = $("midnight");
const midnightGreeting = $("midnightGreeting");
const midnightClose = $("midnightClose");

const musicButton = $("musicButton");
const musicStatus = $("musicStatus");

// ====================================
// PERSONAL SHARING
// ====================================

const params = new URLSearchParams(window.location.search);

const originalSender = (params.get("from") || "")
  .trim()
  .slice(0, 30);

if (originalSender) {
  senderMessage.textContent =
    `${originalSender} has sent you a special New Year surprise!`;
}

function getVisitorName() {
  return nameInput.value.trim().slice(0, 30);
}

function getDisplayName() {
  return getVisitorName() || originalSender || "OTY MKUU";
}

// ====================================
// PERSONAL BRAND
// ====================================

function updateBrand() {
  const name = getDisplayName();

  personalBrand.replaceChildren();

  personalBrand.append(
    document.createTextNode(name.toUpperCase() + " ")
  );

  const year = document.createElement("span");
  year.textContent = "2027";

  personalBrand.appendChild(year);
}

updateBrand();

nameInput.addEventListener("input", () => {
  updateBrand();

  const name = getVisitorName();

  if (!name) {
    shareLinkInput.value = "";
    shareStatus.textContent = "";
    return;
  }

  const url = createPersonalLink();

  if (url) {
    shareLinkInput.value = url;
    shareStatus.textContent = "Your personal link is ready!";
  }
});

// ====================================
// CREATE PERSONAL LINK
// ====================================

function createPersonalLink() {
  const visitorName = getVisitorName();

  if (!visitorName) {
    shareStatus.textContent = "Please enter your name first!";
    nameInput.focus();
    return null;
  }

  const url = new URL(window.location.href);

  url.searchParams.set("from", visitorName);

  return url.toString();
}

function updatePersonalLink() {
  const link = createPersonalLink();

  if (link) {
    shareLinkInput.value = link;
    shareStatus.textContent = "Your personal link is ready!";
  }

  return link;
}

// ====================================
// COUNTDOWN
// ====================================

let celebrationStarted = false;

function getRemainingTime() {
  const difference = Math.max(0, targetDate - Date.now());

  return {
    d: Math.floor(difference / 86400000),
    h: Math.floor((difference / 3600000) % 24),
    m: Math.floor((difference / 60000) % 60),
    s: Math.floor((difference / 1000) % 60)
  };
}

function updatePreviewCountdown() {
  const t = getRemainingTime();

  if (Date.now() >= targetDate) {
    previewCountdown.textContent = "🎉 THE NEW YEAR HAS ARRIVED!";
    previewLock.textContent = "🔓 Your surprise is unlocked!";
    return;
  }

  previewCountdown.textContent =
    `${t.d} DAYS · ${t.h} HOURS · ${t.m} MINUTES · ${t.s} SECONDS`;

  previewLock.textContent =
    "🔒 Your surprise is still locked!";
}

function updateCountdown() {
  const t = getRemainingTime();

  days.textContent = String(t.d).padStart(2, "0");
  hours.textContent = String(t.h).padStart(2, "0");
  minutes.textContent = String(t.m).padStart(2, "0");
  seconds.textContent = String(t.s).padStart(2, "0");

  updatePreviewCountdown();

  if (Date.now() >= targetDate) {
    startCelebration();
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ====================================
// PERSONAL GREETING
// ====================================

function showPersonalGreeting() {
  const visitorName = getDisplayName();

  greeting.textContent =
    `🎉 HAPPY NEW YEAR 2027, ${visitorName.toUpperCase()}! 🎉`;

  greeting.hidden = false;
  lockMessage.hidden = true;
}

// ====================================
// MIDNIGHT UNLOCK
// ====================================

function startCelebration() {
  if (celebrationStarted) return;

  celebrationStarted = true;

  midnightGreeting.textContent =
    `A fantastic 2027 awaits you, ${getDisplayName()}!`;

  midnight.hidden = false;

  showPersonalGreeting();

  celebrationMode = true;
}

surpriseButton.addEventListener("click", () => {
  if (!getVisitorName()) {
    greeting.textContent = "Please enter your name first!";
    greeting.hidden = false;
    nameInput.focus();
    return;
  }

  if (Date.now() < targetDate) {
    greeting.hidden = true;
    lockMessage.hidden = false;
    return;
  }

  showPersonalGreeting();
});

midnightClose.addEventListener("click", () => {
  midnight.hidden = true;
});

// ====================================
// PREVIEW
// ====================================

function openPreview() {
  const visitorName = getVisitorName();

  if (!visitorName) {
    shareStatus.textContent =
      "Enter your name before previewing your page.";

    nameInput.focus();
    return;
  }

  previewHeading.textContent =
    visitorName.toUpperCase() + " 2027";

  updatePreviewCountdown();

  previewOverlay.hidden = false;
}

previewButton.addEventListener("click", openPreview);

closePreview.addEventListener("click", () => {
  previewOverlay.hidden = true;
});

// ====================================
// WHATSAPP SHARING
// ====================================

function shareOnWhatsApp() {
  const link = createPersonalLink();

  if (!link) return;

  const visitorName = getVisitorName();

  const message =
    `Hey! ${visitorName} has sent you a special New Year 2027 surprise! 🎉✨ Open it here: ${link}`;

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
}

whatsappButton.addEventListener("click", () => {
  shareOnWhatsApp();
});

previewShare.addEventListener("click", () => {
  if (!getVisitorName()) return;

  shareOnWhatsApp();
  previewOverlay.hidden = true;
});

// ====================================
// COPY LINK
// ====================================

copyButton.addEventListener("click", async () => {
  const link = updatePersonalLink();

  if (!link) return;

  try {
    await navigator.clipboard.writeText(link);

    shareStatus.textContent =
      "Personal link copied successfully! 🎉";

  } catch (error) {
    shareLinkInput.focus();
    shareLinkInput.select();

    try {
      document.execCommand("copy");

      shareStatus.textContent =
        "Personal link copied successfully! 🎉";

    } catch (copyError) {
      shareStatus.textContent =
        "Select the link and copy it manually.";
    }
  }
});

// ====================================
// FIREWORKS
// ====================================

const canvas = $("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let celebrationMode = false;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createFirework(x, y) {
  const colors = [
    "#f5d47f",
    "#ffcf56",
    "#ffffff",
    "#e89b31",
    "#f8e6b0"
  ];

  const count = celebrationMode ? 65 : 45;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 0.012 + 0.008,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  const chance = celebrationMode ? 0.12 : 0.045;

  if (Math.random() < chance) {
    createFirework(
      Math.random() * window.innerWidth,
      Math.random() * window.innerHeight * 0.65
    );
  }

  particles = particles.filter(p => p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.life -= p.decay;

    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// ====================================
// INSTRUMENTAL MUSIC
// ====================================

let audioContext = null;
let musicPlaying = false;
let musicInterval = null;
let noteIndex = 0;

const melody = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.00, 783.99,
  659.25, 783.99, 987.77, 880.00,
  783.99, 659.25, 587.33, 523.25
];

function playNote(frequency) {
  if (!audioContext || audioContext.state !== "running") return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);

  gain.gain.exponentialRampToValueAtTime(
    0.08,
    audioContext.currentTime + 0.04
  );

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + 0.5
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.55);
}

async function startMusic() {
  try {
    if (!audioContext) {
      audioContext = new (
        window.AudioContext || window.webkitAudioContext
      )();
    }

    await audioContext.resume();

    if (musicPlaying) return;

    musicPlaying = true;

    musicButton.textContent = "♫ MUSIC: ON";
    musicStatus.textContent = "Celebration music is playing!";

    playNote(melody[noteIndex]);

    musicInterval = setInterval(() => {
      noteIndex = (noteIndex + 1) % melody.length;
      playNote(melody[noteIndex]);
    }, 380);

  } catch (error) {
    musicStatus.textContent =
      "Tap the music button to start the music.";
  }
}

function stopMusic() {
  musicPlaying = false;

  clearInterval(musicInterval);

  musicButton.textContent = "♫ MUSIC: OFF";
  musicStatus.textContent = "Music paused.";
}

musicButton.addEventListener("click", () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

// Try automatic playback.
// Browser permission may require the first visitor interaction.

startMusic();

function enableMusicAfterInteraction(event) {
  if (event.target.closest("#musicButton")) return;

  if (!musicPlaying) {
    startMusic();
  }

  document.removeEventListener("pointerdown", enableMusicAfterInteraction);
  document.removeEventListener("keydown", enableMusicAfterInteraction);
}

document.addEventListener("pointerdown", enableMusicAfterInteraction);
document.addEventListener("keydown", enableMusicAfterInteraction);
