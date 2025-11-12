const cursor = document.getElementById('cursor');
const trail = document.getElementById('trail');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let curX = mouseX, curY = mouseY;
const ease = 0.18;

function onMove(e) {
  const evt = e.touches ? e.touches[0] : e;
  mouseX = evt.clientX;
  mouseY = evt.clientY;
  spawnParticle(mouseX, mouseY);
  cursor.classList.add('cursor--big');
  clearTimeout(window.__cursorTimeout);
  window.__cursorTimeout = setTimeout(() => cursor.classList.remove('cursor--big'), 120);
}

window.addEventListener('mousemove', onMove, { passive: true });
window.addEventListener('touchmove', onMove, { passive: true });

window.addEventListener('mouseleave', () => cursor.classList.add('cursor--hidden'));
window.addEventListener('mouseenter', () => cursor.classList.remove('cursor--hidden'));

function animate() {
  curX += (mouseX - curX) * ease;
  curY += (mouseY - curY) * ease;
  cursor.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

function spawnParticle(x, y) {
  const p = document.createElement('div');
  p.className = 'particle';

  const size = 6 + Math.random() * 14;
  p.style.width = size + 'px';
  p.style.height = size + 'px';

  const hue = 250 + Math.random() * 80;
  p.style.filter = `drop-shadow(0 0 ${Math.max(4, size / 3)}px hsl(${hue} 85% 65% / 0.9))`;

  p.style.left = x + 'px';
  p.style.top = y + 'px';
  p.style.opacity = '1';

  trail.appendChild(p);

  const angle = Math.random() * Math.PI * 2;
  const distance = 30 + Math.random() * 60;
  const targetX = x + Math.cos(angle) * distance;
  const targetY = y + Math.sin(angle) * distance;

  const life = 500 + Math.random() * 700;
  const start = performance.now();

  function frame(now) {
    const t = Math.min(1, (now - start) / life);
    const eased = 1 - Math.pow(1 - t, 3);

    const curLeft = x + (targetX - x) * eased;
    const curTop = y + (targetY - y) * eased;
    const scale = 1 - 0.6 * eased;
    const alpha = 1 - eased;

    p.style.transform = `translate(${curLeft}px, ${curTop}px) translate(-50%, -50%) scale(${scale})`;
    p.style.opacity = alpha;

    if (t < 1) requestAnimationFrame(frame);
    else p.remove();
  }
  requestAnimationFrame(frame);
}
