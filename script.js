document.documentElement.classList.add('js');
const menu = document.getElementById('menu');
const links = document.getElementById('links');
const setMenu = open => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));
document.getElementById('year').textContent = new Date().getFullYear();

// show sections as they scroll into view
const sections = document.querySelectorAll('section:not(.hero)');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  sections.forEach(s => io.observe(s));
} else {
  sections.forEach(s => s.classList.add('seen'));
}

// animated circuit-node background
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let nodes = [];
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const count = Math.min(60, Math.floor(innerWidth / 22));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    dx: (Math.random() - .5) * .3, dy: (Math.random() - .5) * .3
  }));
  draw();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  nodes.forEach((a, i) => {
    ctx.fillStyle = ctx.strokeStyle = ['#2ee6d6', '#8b5cf6', '#ff4fa3'][i % 3];
    ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);
    nodes.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) {
        ctx.globalAlpha = 1 - d / 130;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });
  });
}
function tick() {
  nodes.forEach(n => {
    n.x += n.dx; n.y += n.dy;
    if (n.x < 0 || n.x > canvas.width) n.dx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.dy *= -1;
  });
  draw();
  requestAnimationFrame(tick);
}
addEventListener('resize', resize);
resize();
if (!still) tick();
