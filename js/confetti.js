const canvas = document.getElementById('confetti');
const cx = canvas.getContext('2d');
const COLORS = ['#ff6b57', '#f2c94c', '#7cb56b', '#5a9bd8', '#f2a0b5', '#9b72cf'];

let parts = [];
let raf = null;

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize);
resize();

function spawn(p) {
  parts.push(p);
  if (!raf) raf = requestAnimationFrame(step);
}

export function burst(x, y, n = 24) {
  for (let i = 0; i < n; i++) {
    spawn({
      x, y,
      vx: (Math.random() - 0.5) * 10,
      vy: -Math.random() * 9 - 3,
      g: 0.35,
      size: Math.random() * 7 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      life: 60 + Math.random() * 30,
    });
  }
}

export function burstAt(el, n = 24) {
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, n);
}

export function rain(n = 120) {
  for (let i = 0; i < n; i++) {
    spawn({
      x: Math.random() * innerWidth,
      y: -20 - Math.random() * innerHeight * 0.4,
      vx: (Math.random() - 0.5) * 2.4,
      vy: Math.random() * 2.5 + 2.5,
      g: 0.03,
      size: Math.random() * 8 + 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      life: 240,
    });
  }
}

function step() {
  raf = null;
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.g;
    p.rot += p.vr;
    p.life -= 1;
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.rot);
    cx.fillStyle = p.color;
    cx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
    cx.restore();
  }
  if (parts.length) raf = requestAnimationFrame(step);
}
