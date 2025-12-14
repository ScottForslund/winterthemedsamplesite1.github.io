/* =========================================================
   script.js — All interactive features
   ========================================================= */

// Smooth Scroll Navigation
document.querySelectorAll(".navbar a, .footer-nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Collage Slider
const slides = document.querySelectorAll(".carousel-slide img");
const container = document.querySelector(".carousel-slide");
let index = 0;
const speed = 4000;
let loop = setInterval(next, speed);
function next() {
  index = (index + 1) % slides.length;
  container.style.transform = `translateX(-${index * 100}%)`;
}
function prev() {
  index = (index - 1 + slides.length) % slides.length;
  container.style.transform = `translateX(-${index * 100}%)`;
}
function reset() {
  clearInterval(loop);
  loop = setInterval(next, speed);
}
document.querySelector(".right-btn").addEventListener("click", () => {
  next();
  reset();
});
document.querySelector(".left-btn").addEventListener("click", () => {
  prev();
  reset();
});

// Contact Form (email simulator)
const form = document.getElementById("contactForm");
const msg = document.getElementById("responseMessage");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  msg.textContent = `Thank you, ${name}! Your message has been sent — we’ll reach out ASAP.`;
  form.reset();
});

// Countdown & Fireworks
const countdown = document.getElementById("countdown");
const target = new Date("January 1, 2026 00:00:00").getTime();
let timer = setInterval(() => {
  const now = Date.now(),
    diff = target - now;
  if (diff <= 0) {
    clearInterval(timer);
    countdown.textContent = "🎆 Happy New Year 2026! 🎆";
    showFireworks();
  } else {
    const d = Math.floor(diff / 86400000),
      h = Math.floor((diff % 86400000) / 3600000),
      m = Math.floor((diff % 3600000) / 60000),
      s = Math.floor((diff % 60000) / 1000);
    countdown.textContent = `${d} d ${h} h ${m} m ${s} s`;
  }
}, 1000);

// Fireworks Effect
function showFireworks() {
  const canvas = document.getElementById("fireworks"),
    ctx = canvas.getContext("2d"),
    message = document.getElementById("newYearMessage");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = "block";
  message.style.display = "block";
  const particles = [];
  function Particle(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = Math.random() * 3 + 2;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = Math.random() * -5 - 3;
    this.alpha = 1;
  }
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.alpha -= 0.01;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      if (p.alpha <= 0) particles.splice(i, 1);
    });
    if (particles.length) requestAnimationFrame(animate);
  }
  setInterval(() => {
    const x = Math.random() * canvas.width,
      y = (Math.random() * canvas.height) / 2;
    for (let i = 0; i < 80; i++) {
      const color = `hsl(${Math.random() * 360},100%,50%)`;
      particles.push(new Particle(x, y, color));
    }
    animate();
  }, 800);
}
/* =========================================================
   Snowfall Overlay Function
   ========================================================= */
function startSnowfall() {
  const canvas = document.getElementById("snowfall");
  const ctx = canvas.getContext("2d");
  let width = window.innerWidth;
  let height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  const flakes = [];
  const maxFlakes = 120;

  // create initial snowflakes
  for (let i = 0; i < maxFlakes; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3 + 1,
      speed: Math.random() * 1 + 0.3,
      drift: Math.random() * 1 - 0.5,
    });
  }

  // handle window resize
  window.addEventListener("resize", () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  });

  function drawFlakes() {
    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    flakes.forEach((flake) => {
      ctx.moveTo(flake.x, flake.y);
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    });
    ctx.fill();
    updateFlakes();
    requestAnimationFrame(drawFlakes);
  }

  function updateFlakes() {
    flakes.forEach((flake) => {
      flake.y += flake.speed;
      flake.x += flake.drift;
      if (flake.y > height) {
        flake.y = -flake.radius;
        flake.x = Math.random() * width;
      }
      if (flake.x > width) flake.x = 0;
      if (flake.x < 0) flake.x = width;
    });
  }

  drawFlakes();
}

// start snowfall once DOM is loaded
document.addEventListener("DOMContentLoaded", startSnowfall);
