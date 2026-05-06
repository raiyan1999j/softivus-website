import './suppress-errors.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

import '../css/index.css';
import '../css/allwork.css';

import { initMainPage } from './mainpage.js';
import { initAboutPage } from './about.js';
import { initServicesPage } from './services.js';
import { initWorkPage } from './work.js';
import { initResourcesPage } from './resources.js';
import { initContactPage } from './contact.js';
import { initDetailsPage } from './details.js';
import { initAllWorkPage } from './allwork.js';

/* ── 0. GSAP Plugins ── */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrambleTextPlugin);

let smoother;
if (!reducedMotion) {
  smoother = ScrollSmoother.create({
    smooth: 1.5,
    effects: true,
    smoothTouch: 0.1,
  });
}

/* ── 1. Global Components (Cursor, Nav, HUD) ── */

// Custom Cursor
const cD = document.getElementById('cD');
const cR = document.getElementById('cR');

if (window.matchMedia('(pointer: fine)').matches) {
  let mx = innerWidth / 2,
    my = innerHeight / 2,
    rx = mx,
    ry = my;
  let idle = true;
  let idleTimer;

  function startLoop() {
    if (idle) {
      idle = false;
      requestAnimationFrame(loop);
    }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { idle = true; }, 3000);
  }

  function loop() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    if (cR) {
      cR.style.left = rx + 'px';
      cR.style.top = ry + 'px';
    }
    if (!idle) requestAnimationFrame(loop);
  }

  document.addEventListener(
    'mousemove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cD) {
        cD.style.left = mx + 'px';
        cD.style.top = my + 'px';
      }
      startLoop();
    },
    { passive: true }
  );

  if (cD && cR) {
    document.querySelectorAll('a,button,.feature-column,.svc-card,.svc-toggle,.foot-links a').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cD.classList.add('on');
        cR.classList.add('on');
      });
      el.addEventListener('mouseleave', () => {
        cD.classList.remove('on');
        cR.classList.remove('on');
      });
    });
  }
}

// Nav scroll
ScrollTrigger.create({
  start: 40,
  onToggle: (self) => {
    const nav = document.getElementById('mainNav');
    if (nav) nav.classList.toggle('scrolled', self.isActive);
  },
});

// Active Nav Link
const currentPath = window.location.pathname;
const currentPage = currentPath.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (!href) return;

  // Clean href for comparison (remove ./ if present)
  const cleanHref = href.replace('./', '');

  // Handle home page specifically
  if ((currentPage === 'index.html' || currentPage === '') && (cleanHref === '/' || cleanHref === 'index.html')) {
    link.classList.add('active');
  } else if (cleanHref === currentPage) {
    link.classList.add('active');
  }
});

// Burger menu
const bgBtn = document.getElementById('burger');
const mo = document.getElementById('mobile-nav');
if (bgBtn && mo) {
  bgBtn.addEventListener('click', () => {
    const isOpen = bgBtn.classList.toggle('open');
    mo.classList.toggle('open', isOpen);
    bgBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen) {
      gsap.fromTo(mo.querySelectorAll('a'), { opacity: 0, y: 30 }, { opacity: 0.7, y: 0, duration: 0.4, stagger: 0.06 });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mo.classList.contains('open')) {
      bgBtn.click();
    }
  });
}

// HUD Clock
const coordTL = document.getElementById('coordTL');
if (coordTL) {
  setInterval(() => {
    const ts = new Date().toISOString().slice(11, 19);
    coordTL.textContent = `SYS://SOFTIVUS.ENG.V8 [${ts}]`;
  }, 1000);
}

// Reveal Observer
const revealIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealIO.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealIO.observe(el));

/* ── 2. Global Anchor Smooth Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      if (mo && mo.classList.contains('open')) bgBtn.click();
      smoother ? smoother.scrollTo(targetEl, true) : targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── 3. Global Reveal Animations (Entrance Effects) ── */
export function initGlobalReveals() {
  const reveals = gsap.utils.toArray('.tp_fade_anim');
  if (reveals.length > 0) {
    reveals.forEach((item) => {
      const delay = parseFloat(item.getAttribute('data-delay')) || 0.1;
      const direction = item.getAttribute('data-fade-from') || 'bottom';
      const offset = parseInt(item.getAttribute('data-fade-offset')) || 40;
      const yEnd = parseInt(item.getAttribute('data-y-end')) || 0;
      const xEnd = parseInt(item.getAttribute('data-x-end')) || 0;

      // Set initial state
      gsap.set(item, {
        autoAlpha: 0,
        y: direction === 'bottom' ? offset + yEnd : direction === 'top' ? -offset + yEnd : yEnd,
        x: direction === 'left' ? -offset + xEnd : direction === 'right' ? offset + xEnd : xEnd,
      });

      ScrollTrigger.create({
        trigger: item,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          gsap.to(item, {
            autoAlpha: 1,
            y: yEnd,
            x: xEnd,
            duration: 1.25,
            delay: delay,
            ease: 'power4.out',
          });
        },
      });
    });
  }
}
initGlobalReveals();

/* ── 4. Global Marquee Helper ── */
export function initMarquees() {
  document.querySelectorAll('.proof-track, .foot-marquee-track').forEach((track) => {
    if (track.dataset.marqueeDone === 'true') return;

    const originalItems = [...track.children];
    if (originalItems.length === 0) return;

    // Clear and re-populate with exactly 4 sets to ensure consistent speed
    track.innerHTML = '';
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 4; i++) {
      originalItems.forEach(item => fragment.appendChild(item.cloneNode(true)));
    }
    track.appendChild(fragment);
    track.dataset.marqueeDone = 'true';
  });
}
initMarquees();

/* ── 4. Initialize Page-Specific Modules ── */
/* ── 4. Footer Back to Top ── */
const footBtt = document.getElementById('footBtt');
if (footBtt) {
  footBtt.addEventListener('click', () => {
    smoother ? smoother.scrollTo(0, true) : window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── 3. Initialize Page-Specific Modules ── */
if (currentPage.startsWith('index') || currentPage === '') {
  initMainPage(reducedMotion, smoother);
} else if (currentPage.startsWith('about')) {
  initAboutPage(reducedMotion, smoother);
} else if (currentPage.startsWith('services')) {
  initServicesPage(reducedMotion, smoother);
} else if (currentPage.startsWith('work')) {
  initWorkPage(reducedMotion, smoother);
} else if (currentPage.startsWith('resources')) {
  initResourcesPage(reducedMotion, smoother);
} else if (currentPage.startsWith('contact')) {
  initContactPage(reducedMotion, smoother);
} else if (currentPage.startsWith('details')) {
  try {
    initDetailsPage(reducedMotion, smoother);
  } catch (err) {
    console.warn('initDetailsPage failed:', err);
  }
} else if (currentPage.startsWith('allwork')) {
  try {
    initAllWorkPage(reducedMotion, smoother);
  } catch (err) {
    console.warn('initAllWorkPage failed:', err);
  }
}
