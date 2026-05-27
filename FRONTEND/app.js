// ──────────────────────────────────────────────
// 1. MATRIX RAIN
// ──────────────────────────────────────────────
const canvas = document.getElementById('matrixCanvas');
let ctx = canvas.getContext('2d');
let width, height, drops = [], animationId;
const fontSize = 18;
const matrixSymbols = ['0','1'];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  drops = Array.from({ length: Math.floor(width / fontSize) }, () => Math.random() * -height / fontSize);
}

function drawMatrix() {
  ctx.fillStyle = 'rgba(0,0,0,0.07)';
  ctx.fillRect(0, 0, width, height);
  ctx.font = `bold ${fontSize}px 'Courier New', monospace`;
  drops.forEach((y, i) => {
    const char = matrixSymbols[Math.random() > 0.5 ? 1 : 0];
    const x = i * fontSize;
    const px = y * fontSize;
    ctx.fillStyle = Math.random() > 0.97 ? '#ccffcc' : '#33ff66';
    ctx.fillText(char, x, px);
    if (px > height && Math.random() > 0.975) drops[i] = 0;
    drops[i] += 1;
  });
  animationId = requestAnimationFrame(drawMatrix);
}

resizeCanvas();
drawMatrix();
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(resizeCanvas, 150);
});
canvas.style.pointerEvents = 'none';

// ──────────────────────────────────────────────
// 2. TYPED.JS
// ──────────────────────────────────────────────
new Typed('.typing', {
  strings: ['AI Enthusiast', 'Web Developer', 'Networking Student', 'Future Software Engineer', 'Open-Source Builder'],
  typeSpeed: 90,
  backSpeed: 50,
  loop: true,
  smartBackspace: true,
});

// ──────────────────────────────────────────────
// 3. AOS
// ──────────────────────────────────────────────
AOS.init({ duration: 900, once: true, offset: 80, easing: 'ease-out-cubic' });

// ──────────────────────────────────────────────
// 4. THEME TOGGLE
// ──────────────────────────────────────────────
const toggleBtn = document.getElementById('theme-toggle');
function updateIcon() {
  toggleBtn.querySelector('i').className =
    document.body.classList.contains('light-mode') ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
if (localStorage.getItem('theme') === 'light') document.body.classList.add('light-mode');
updateIcon();
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
  updateIcon();
});

// ──────────────────────────────────────────────
// 5. MOBILE MENU
// ──────────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('active');
  hamburger.querySelector('i').className = open ? 'fa-solid fa-times' : 'fa-solid fa-bars';
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.querySelector('i').className = 'fa-solid fa-bars';
  });
});

// ──────────────────────────────────────────────
// 6. SCROLL PROGRESS BAR
// ──────────────────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = pct + '%';
}, { passive: true });

// ──────────────────────────────────────────────
// 7. BACK TO TOP
// ──────────────────────────────────────────────
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ──────────────────────────────────────────────
// 8. CUSTOM CURSOR
// ──────────────────────────────────────────────
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a,button,.project-card,.social-link').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hover'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
});

// ──────────────────────────────────────────────
// 9. SKILL BAR ANIMATION (IntersectionObserver)
// ──────────────────────────────────────────────
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skills-block').forEach(el => skillObserver.observe(el));

// ──────────────────────────────────────────────
// 10. COUNTER ANIMATION
// ──────────────────────────────────────────────
function animateCounters(entries) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('[data-target]').forEach(el => {
      const target = +el.dataset.target;
      let start = 0;
      const step = () => {
        start += Math.ceil(target / 30);
        if (start >= target) { el.textContent = target + '+'; return; }
        el.textContent = start;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    counterObs.unobserve(entry.target);
  });
}
const counterObs = new IntersectionObserver(animateCounters, { threshold: 0.5 });
document.querySelectorAll('.stats-grid').forEach(el => counterObs.observe(el));

// ──────────────────────────────────────────────
// 11. TOAST NOTIFICATION
// ──────────────────────────────────────────────
function showToast(msg, duration = 3000) {
  const t = document.createElement('div');
  Object.assign(t.style, {
    position: 'fixed', bottom: '1.5rem', right: '1.5rem',
    background: '#00ff41', color: '#000',
    padding: '10px 18px', borderRadius: '4px',
    fontWeight: 'bold', zIndex: '9999',
    fontFamily: "'Share Tech Mono', monospace",
    boxShadow: '0 0 20px rgba(0,255,65,0.4)',
    fontSize: '0.85rem', letterSpacing: '0.05em',
    transform: 'translateY(20px)', opacity: '0',
    transition: 'all 0.3s ease'
  });
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.transform = 'translateY(0)'; t.style.opacity = '1'; });
  setTimeout(() => {
    t.style.transform = 'translateY(20px)'; t.style.opacity = '0';
    setTimeout(() => t.remove(), 300);
  }, duration);
}

// ──────────────────────────────────────────────
// 13. FORMSPREE HANDLER
// ──────────────────────────────────────────────
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const url = form.action;
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

  if (url.includes('yourformid')) {
    feedback.innerHTML = '<div class="form-success">✨ Demo mode — replace your Formspree ID to receive real emails. Thanks!</div>';
    form.reset();
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    setTimeout(() => feedback.innerHTML = '', 5000);
    return;
  }

  try {
    const res = await fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (res.ok) {
      feedback.innerHTML = '<div class="form-success">✅ Message sent! I\'ll reply within 24 hours.</div>';
      form.reset();
      showToast('✅ Message sent!');
    } else throw new Error();
  } catch {
    feedback.innerHTML = '<div class="form-error">⚠️ Sending failed. Email directly: shepardmwamba@gmail.com</div>';
  }

  btn.disabled = false;
  btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
  setTimeout(() => feedback.innerHTML = '', 6000);
});

// ──────────────────────────────────────────────
// 14. SMOOTH SCROLL
// ──────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#' || !id) return;
    const el = document.querySelector(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ──────────────────────────────────────────────
// 15. ACTIVE NAV LINK ON SCROLL
// ──────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--green)' : '';
  });
}, { passive: true });

// ──────────────────────────────────────────────
// 16. PROFILE IMAGE FALLBACK
// ──────────────────────────────────────────────
const profileImg = document.getElementById('profileImg');
profileImg.addEventListener('error', () => {
  profileImg.src = 'https://ui-avatars.com/api/?background=0a140c&color=00ff41&bold=true&size=300&name=SM';
});

// ──────────────────────────────────────────────
// 17. FOOTER YEAR
// ──────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();
