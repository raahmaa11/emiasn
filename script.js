/* ================================
   EMIASN – script.js
   ================================ */

// ── Current page tracker ──
let currentPage = 'home';

// ── Show / hide pages ──
function showPage(pageId) {
  // Hide all
  document.querySelectorAll('.page-section').forEach(s => s.classList.add('hidden'));
  // Show target
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.remove('hidden');
    currentPage = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateNavLinks(pageId);
  }
}

function updateNavLinks(pageId) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-page'));
}

// ── Navbar scroll effect ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 20) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── Mobile menu ──
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const bar1 = document.getElementById('bar1');
  const bar2 = document.getElementById('bar2');
  const bar3 = document.getElementById('bar3');
  const isHidden = menu.classList.contains('hidden');
  menu.classList.toggle('hidden');
  if (!isHidden) {
    bar1.style.transform = '';
    bar2.style.opacity = '1';
    bar3.style.width = '1.5rem';
  } else {
    bar1.style.transform = 'rotate(45deg) translate(5px, 5px)';
    bar2.style.opacity = '0';
    bar3.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    bar3.style.width = '1.5rem';
  }
}

// ── Custom cursor ──
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;
  cursor.style.left = cursorX + 'px';
  cursor.style.top  = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, input, select, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '36px';
    cursor.style.height = '36px';
    cursor.style.background = 'rgba(0,229,255,.1)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '20px';
    cursor.style.height = '20px';
    cursor.style.background = 'transparent';
  });
});

// ── Particle Canvas ──
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x    = Math.random() * canvas.width;
    this.y    = Math.random() * canvas.height;
    this.vx   = (Math.random() - .5) * .4;
    this.vy   = (Math.random() - .5) * .4;
    this.size = Math.random() * 1.5 + .5;
    this.alpha= Math.random() * .4 + .1;
    this.life = Math.random() * 200 + 100;
    this.age  = 0;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.age++;
    if (this.age > this.life || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    const fade = this.age < 20 ? this.age / 20 : this.age > this.life - 20 ? (this.life - this.age) / 20 : 1;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,229,255,${this.alpha * fade})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Draw connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,229,255,${(1 - dist / 100) * .08})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
    particles[i].update();
    particles[i].draw();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── Counter animation ──
function animateCounters() {
  document.querySelectorAll('.counter').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      counter.textContent = Math.floor(current) + (counter.dataset.suffix || '+');
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// Trigger counters when home page is shown
const origShowPage = showPage;
showPage = function(pageId) {
  origShowPage(pageId);
  if (pageId === 'home') setTimeout(animateCounters, 300);
};

// Initial counter animation
setTimeout(animateCounters, 500);

// ── Sector tabs (Solutions page) ──
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('sector-tab')) {
    const sector = e.target.dataset.sector;
    // Update tabs
    document.querySelectorAll('.sector-tab').forEach(t => {
      t.classList.remove('active', 'bg-primary/10', 'border-primary', 'text-primary');
      t.classList.add('border-border', 'text-muted');
    });
    e.target.classList.add('active', 'bg-primary/10', 'border-primary', 'text-primary');
    e.target.classList.remove('border-border', 'text-muted');
    // Update panels
    document.querySelectorAll('.sector-panel').forEach(p => {
      if (p.dataset.panel === sector) p.classList.remove('hidden');
      else p.classList.add('hidden');
    });
  }
});

// ── FAQ accordion ──
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const icon   = btn.querySelector('i');
  const isOpen = !answer.classList.contains('hidden');
  // Close all
  document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
  document.querySelectorAll('.faq-item button i').forEach(i => {
    i.classList.remove('fa-minus');
    i.classList.add('fa-plus');
    i.style.transform = '';
  });
  // Open clicked
  if (!isOpen) {
    answer.classList.remove('hidden');
    icon.classList.remove('fa-plus');
    icon.classList.add('fa-minus');
    icon.style.transform = 'rotate(180deg)';
  }
}

// ── Toast notification ──
function showToast(message) {
  const toast = document.getElementById('toast');
  const msg   = document.getElementById('toast-message');
  msg.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3500);
}

// ── Form submissions ──
function submitContact() {
  showToast('✅ Message envoyé avec succès ! Nous vous répondrons sous 24h.');
}
function submitApplication() {
  showToast('🎉 Candidature soumise ! Notre équipe RH vous contactera sous 72h.');
  setTimeout(() => showPage('careers'), 2000);
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
  // Add smooth hover to all interactive elements for cursor
  document.querySelectorAll('a, button, input, select, textarea, .service-card').forEach(el => {
    if (!el._cursorBound) {
      el._cursorBound = true;
      el.addEventListener('mouseenter', () => {
        cursor.style.width  = '36px';
        cursor.style.height = '36px';
        cursor.style.background = 'rgba(0,229,255,.1)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width  = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'transparent';
      });
    }
  });
});
