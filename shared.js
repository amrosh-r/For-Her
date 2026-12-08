const WEB3FORMS_ACCESS_KEY = "63065be2-cf1c-4489-9c4d-2caa29dc6886";
let activePage = 1;

const meetData = {
  choice: "",
  day: "",
  time: "",
  place: "",
  note: ""
};

const symbolsLayer = document.getElementById("symbolsLayer");
const driftSymbols = ["✦", "✧", "♡", "❀", "⋆"];
if (symbolsLayer) {
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.className = "sym-float";
    s.textContent = driftSymbols[i % driftSymbols.length];
    s.style.left = (Math.random() * 94 + 2) + "%";
    s.style.fontSize = (14 + Math.random() * 8) + "px";
    s.style.animationDuration = (11 + Math.random() * 10) + "s";
    s.style.animationDelay = (Math.random() * 10) + "s";
    symbolsLayer.appendChild(s);
  }
}

document.addEventListener("pointerdown", (e) => {
  const burstChars = ["✦", "♡", "❀", "✧", "⋆"];
  for (let i = 0; i < 5; i++) {
    const el = document.createElement("span");
    el.className = "tap-burst";
    el.textContent = burstChars[i % burstChars.length];
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
    const angle = (Math.random() * Math.PI) + Math.PI;
    const dist = 35 + Math.random() * 55;
    el.style.setProperty("--dx", (Math.cos(angle) * dist) + "px");
    el.style.setProperty("--dy", (Math.sin(angle) * dist - 20) + "px");
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
});

const bgMusic = document.getElementById("bgMusic");
const soundBtn = document.getElementById("soundBtn");
const soundSym = document.getElementById("soundSym");
const soundTag = document.getElementById("soundTag");
let audioMode = 0;

function applyAudioMode() {
  if (!bgMusic || !soundBtn || !soundSym || !soundTag) return;
  if (audioMode === 0) {
    bgMusic.volume = 0.25;
    soundBtn.classList.remove("paused");
    soundSym.textContent = "♪";
    soundTag.textContent = "Soft";
    bgMusic.play().catch(() => {});
  } else if (audioMode === 1) {
    bgMusic.volume = 0.85;
    soundBtn.classList.remove("paused");
    soundSym.textContent = "♫";
    soundTag.textContent = "Loud";
    bgMusic.play().catch(() => {});
  } else {
    bgMusic.pause();
    soundBtn.classList.add("paused");
    soundSym.textContent = "❚❚";
    soundTag.textContent = "Paused";
  }
}

function initAudioAutoplay() {
  if (!bgMusic || !soundBtn || !soundSym || !soundTag) return;
  audioMode = 0;
  bgMusic.volume = 0.25;
  bgMusic.play().then(() => {
    soundBtn.classList.remove("paused");
    soundSym.textContent = "♪";
    soundTag.textContent = "Soft";
  }).catch(() => {
    const unlock = () => {
      if (audioMode !== 2) {
        applyAudioMode();
      }
      document.removeEventListener("pointerdown", unlock);
    };
    document.addEventListener("pointerdown", unlock);
  });
}

function cycleAudio(e) {
  if (e) e.stopPropagation();
  audioMode = (audioMode + 1) % 3;
  applyAudioMode();
  if (soundTag) logActivity("Audio mode: " + soundTag.textContent);
}

const sessionId = "sess_" + Math.random().toString(36).substring(2, 8);
const timeline = [];

function logActivity(action) {
  const istTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  timeline.push(`[${istTime}] ${action}`);
}

function goToPage(num, logLabel) {
  activePage = num;
  if (logLabel && typeof logActivity === "function") logActivity(logLabel);

  document.querySelectorAll(".pill").forEach((p, idx) => {
    p.classList.toggle("active", num >= 1 && idx < num);
  });

  const view = document.getElementById("appView");
  if (!view) return;
  view.style.animation = "none";
  void view.offsetWidth;
  view.style.animation = "slideFade 0.45s cubic-bezier(0.16, 1, 0.3, 1)";

  const fn = window["renderPage" + num] || globalThis["renderPage" + num];
  if (typeof fn === "function") fn(view);
}

window.goToPage = goToPage;
window.cycleAudio = cycleAudio;
window.initAudioAutoplay = initAudioAutoplay;
window.logActivity = logActivity;