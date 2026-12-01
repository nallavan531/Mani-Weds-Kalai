
// Scratch-to-Reveal Wedding Date Card

(() => {
  const canvas = document.getElementById("scratch");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;

  // Setup Scratch Canvas
  function setupCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Golden Scratch Layer
    const gradient = ctx.createLinearGradient(
      0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#c9ad73");
    gradient.addColorStop(0.5, "#ead9ae");
    gradient.addColorStop(1, "#b18e50");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Scratch Text
    ctx.fillStyle = "#493d27";
    ctx.textAlign = "center";
    ctx.font = "600 11px Arial";

    ctx.fillText(
      "✦ SCRATCH HERE ✦",
      rect.width / 2,
      rect.height / 2 + 4
    );

    // Enable Erasing
    ctx.globalCompositeOperation = "destination-out";
  }

  // Get Touch / Mouse Position
  function getPointerPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  // Scratch Function
  function scratch(event) {
    if (!drawing) return;

    const point = getPointerPosition(event);

    ctx.beginPath();
    ctx.arc(
      point.x,
      point.y,
      19,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }

  // Start Scratching
  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;

    canvas.setPointerCapture(event.pointerId);

    scratch(event);
  });

  // Continue Scratching
  canvas.addEventListener("pointermove", scratch);

  // Stop Scratching
  canvas.addEventListener("pointerup", () => {
    drawing = false;
  });

  canvas.addEventListener("pointercancel", () => {
    drawing = false;
  });

  // Initialize
  setupCanvas();

  // Responsive Canvas
  window.addEventListener("resize", setupCanvas);

})();


const openButton = document.getElementById('openInvitation');
const welcome = document.getElementById('welcome');
const invitation = document.getElementById('invitation');
const musicButton = document.getElementById('musicToggle');
const music = document.getElementById('backgroundMusic');

openButton.addEventListener('click', () => {
welcome.style.display = 'none';
invitation.classList.add('show');
musicButton.style.display = 'grid';
window.scrollTo({ top: 0, behavior: 'smooth' });
});

musicButton.addEventListener('click', async () => {
if (music.pause) {
try {
await music.play();
musicButton.classList.add('active');
} catch (error) {
alert('Please add your song file as song.mp3 and tap again.');
}
} else {
music.play();
musicButton.classList.remove('active');
}
});

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('visible');
observer.unobserve(entry.target);
}
});
}, { threshold: 0.12 });

document.querySelectorAll('.photo-card').forEach(card => observer.observe(card));


