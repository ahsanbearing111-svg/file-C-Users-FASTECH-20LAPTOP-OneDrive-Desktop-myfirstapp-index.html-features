/* ═══════════════════════════════════════════════════
   script.js — MyFirstApp Website Interactivity
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── Navbar scroll effect ──────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Hamburger menu ────────────────────────────────── */
const hamburger   = document.getElementById('hamburger');
const navLinks    = document.querySelector('.nav-links');
const navCta      = document.querySelector('.nav-cta');
const hamSpans    = hamburger?.querySelectorAll('span');
let menuOpen      = false;

function openMenu() {
  menuOpen = true;
  navLinks?.classList.add('mobile-open');
  navCta?.classList.add('mobile-open');
  // Animate hamburger → X
  if (hamSpans) {
    hamSpans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
    hamSpans[1].style.cssText = 'opacity:0; transform:scaleX(0)';
    hamSpans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
  }
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menuOpen = false;
  navLinks?.classList.remove('mobile-open');
  navCta?.classList.remove('mobile-open');
  // Restore hamburger
  if (hamSpans) {
    hamSpans[0].style.cssText = '';
    hamSpans[1].style.cssText = '';
    hamSpans[2].style.cssText = '';
  }
  document.body.style.overflow = '';
}

hamburger?.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());

// Close menu when a nav link is clicked
navLinks?.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') closeMenu();
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (menuOpen && !navbar.contains(e.target)) closeMenu();
});

// Close menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && menuOpen) closeMenu();
}, { passive: true });

/* ── Scroll-reveal animation ───────────────────────── */
const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay for sibling elements
      const siblings = entry.target.parentElement?.querySelectorAll('[data-animate]');
      let delay = 0;
      if (siblings) {
        siblings.forEach((el, idx) => {
          if (el === entry.target) delay = idx * 80;
        });
      }
      setTimeout(() => {
        entry.target.classList.add('in-view');
      }, delay);
      animateObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-animate]').forEach(el => {
  animateObserver.observe(el);
});

/* ── Counter animation ─────────────────────────────── */
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number[data-count]').forEach(el => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        animateCounter(el, target);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ── Smooth active nav link highlighting ───────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));

/* ── Calculator keypad animation (hero) ────────────── */
const calcButtons = document.querySelectorAll('.cb');
const calcResult = document.querySelector('.calc-result');
const calcExpr = document.querySelector('.calc-expr');

let sequence = ['7', '8', '5', '4', '='];
let seqIdx = 0;
let display = '0';
let expression = '';

function simulatePress() {
  if (!calcResult) return;
  const key = sequence[seqIdx % sequence.length];
  seqIdx++;

  // Highlight button briefly
  calcButtons.forEach(btn => {
    if (btn.textContent.trim() === key) {
      btn.style.transform = 'scale(0.9)';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.style.transform = '';
        btn.style.opacity = '';
      }, 150);
    }
  });

  if (key === '=') {
    calcExpr.textContent = `${display} =`;
    calcResult.style.transform = 'translateY(4px)';
    calcResult.style.opacity = '0.5';
    setTimeout(() => {
      calcResult.textContent = display;
      calcResult.style.transform = '';
      calcResult.style.opacity = '';
      display = '0';
      expression = '';
    }, 200);
  } else {
    if (display === '0') display = key;
    else display += key;
    expression = display;
    calcResult.textContent = display;
    calcExpr.textContent = '';
  }

  setTimeout(simulatePress, seqIdx % sequence.length === 0 ? 2000 : 500);
}

// Start simulation after 1.5s
setTimeout(simulatePress, 1500);

/* ── Parallax on hero orbs ─────────────────────────── */
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;

  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  const orb3 = document.querySelector('.orb-3');

  if (orb1) orb1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
  if (orb3) orb3.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px) translate(-50%, -50%)`;
}, { passive: true });

/* ── Feature card tilt ─────────────────────────────── */
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    card.style.transform = `translateY(-4px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
    setTimeout(() => card.style.transition = '', 400);
  });
});

/* ── Typed headline effect ─────────────────────────── */
(function typewriterEffect() {
  const phrases = ['Secure the Present', 'Own Your Privacy', 'Hide Your Secrets'];
  const target = document.querySelector('.hero-title .gradient-text');
  if (!target) return;

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const phrase = phrases[phraseIdx];
    if (!deleting) {
      charIdx++;
      target.textContent = phrase.slice(0, charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 65);
    } else {
      charIdx--;
      target.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 35);
    }
  }

  // Start after hero animations complete
  setTimeout(tick, 1800);
})();

/* ── Smooth CTA button ripple ──────────────────────── */
document.querySelectorAll('.btn-primary, .btn-ghost').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.15);
      top: ${e.clientY - rect.top - size/2}px;
      left: ${e.clientX - rect.left - size/2}px;
      transform: scale(0);
      animation: ripple 0.5s ease-out forwards;
      pointer-events: none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to { transform: scale(2.5); opacity: 0; }
  }
  .nav-links a.active { color: #fff !important; }
  @media (max-width: 768px) {
    .nav-links.mobile-open {
      display: flex !important;
      flex-direction: column;
      position: fixed;
      top: 64px; left: 0; right: 0;
      background: rgba(0,0,0,0.95);
      backdrop-filter: blur(20px);
      padding: 24px;
      gap: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      z-index: 999;
    }
    .nav-cta.mobile-open {
      display: block !important;
    }
  }
`;
document.head.appendChild(style);

console.log('%c🔐 MyFirstApp — Calculator Vault', 'color:#7C3AED;font-size:16px;font-weight:bold');
console.log('%cBuilt with Flutter + AES-256 Encryption', 'color:#06B6D4;font-size:12px');
