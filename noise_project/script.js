// Links
const noiseLink = "https://www.instagram.com/noisemagazine.r?igsh=MXZ5M3Ziemh0b2RhZQ==";
const spotifyLink = "https://open.spotify.com/playlist/78WqxZ51eOvHAvNyUUuKgX?si=jm2tHtISSE-NNRv0IO-YhQ&pi=UBfUSt8TTvGYk";

// Buttons behavior
document.querySelectorAll(".menu .btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("playlist")) {
      window.open(spotifyLink, "_blank");
    } else {
      window.open(noiseLink, "_blank");
    }
  });
});

// Equalizer bars
const bars = document.querySelectorAll(".status-panel .bars span");
function animateBars() {
  bars.forEach((bar) => {
    const newHeight = Math.random() * 18 + 6;
    bar.style.height = `${newHeight}px`;
  });
}
setInterval(animateBars, 700);

// PARALLAX
(function () {
  const bg = document.querySelector(".bg-parallax");
  if (!bg) return;

  const sensitivity = 18;
  const ease = 0.08;
  let currentX = 0, currentY = 0;
  let targetX = 0, targetY = 0;

  document.addEventListener("mousemove", (e) => {
    const halfW = window.innerWidth / 2;
    const halfH = window.innerHeight / 2;
    const deltaX = (e.clientX - halfW) / halfW;
    const deltaY = (e.clientY - halfH) / halfH;
    targetX = -deltaX * sensitivity;
    targetY = -deltaY * sensitivity;
  });

  window.addEventListener("scroll", () => {
    const scrollFactor = Math.min(window.scrollY / 1200, 0.6);
    targetY = -scrollFactor * 6;
  });

  function rafLoop() {
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;
    bg.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(1.02)`;
    requestAnimationFrame(rafLoop);
  }
  rafLoop();
})();

// ===== CARROSSEL =====
const images = document.querySelectorAll(".carousel .noise-img");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

let currentIndex = 0;

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});
