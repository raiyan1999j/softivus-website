
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

import '../css/index.css';
import { renderWorkCards, initAboutStats } from './additional.js';

/* ── 0. GSAP ScrollSmoother ── */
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

/* ── 1. Custom Cursor (fine pointer only) ── */
const cD = document.getElementById('cD');
const cR = document.getElementById('cR');

// Only run cursor logic on fine-pointer devices
if (window.matchMedia('(pointer: fine)').matches) {
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  let rafCursor;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (cD) {
      cD.style.left = mx + 'px'; cD.style.top = my + 'px';
    }
  }, { passive: true });

  (function loop() {
    rx += (mx - rx) * .1;
    ry += (my - ry) * .1;
    if (cR) { // Guard cR access
      cR.style.left = rx + 'px'; cR.style.top = ry + 'px';
    }
    rafCursor = requestAnimationFrame(loop);
  })();

  if (cD && cR) { // Guard classList changes
    document.querySelectorAll('a,button,.feature-column').forEach(el => {
      el.addEventListener('mouseenter', () => { cD.classList.add('on'); cR.classList.add('on'); });
      el.addEventListener('mouseleave', () => { cD.classList.remove('on'); cR.classList.remove('on'); });
    });
  }
}

/* ── 2. Video + HUD entrance state ── */
if (!reducedMotion) {
  const heroVidInit = document.getElementById('heroVideo');
  const heroOverlayInit = document.querySelector('.hero-video-overlay');
  const hudInit = document.querySelector('.hud');
  
  if (heroVidInit) heroVidInit.style.opacity = '0';
  if (heroOverlayInit) heroOverlayInit.style.opacity = '0';
  if (hudInit) hudInit.style.opacity = '0';
}

/* ── 2b. Video performance — pause when tab hidden ── */
const heroVid = document.getElementById('heroVideo');
document.addEventListener('visibilitychange', () => {
  const wVid = document.getElementById('viewVideo');
  if (document.hidden) {
    if (heroVid) heroVid.pause();
    if (wVid && !wVid.paused) wVid.pause();
  } else {
    if (heroVid) heroVid.play();
  }
});

/* ── 3. Nav scroll (ScrollTrigger-based) ── */
ScrollTrigger.create({
  start: 40,
  onToggle: self => {
    document.getElementById('mainNav').classList.toggle('scrolled', self.isActive);
  }
});

/* ── 4. Burger ── */
const bgBtn = document.getElementById('burger');
const mo = document.getElementById('mobile-nav');
bgBtn.addEventListener('click', () => {
  const isOpen = bgBtn.classList.toggle('open');
  mo.classList.toggle('open', isOpen);
  bgBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  bgBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

  /* Stagger mobile links */
  if (isOpen) {
    gsap.fromTo(mo.querySelectorAll('a'),
      { opacity: 0, y: 30 },
      { opacity: 0.7, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out', delay: 0.15 }
    );
  }
});
// Close on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mo.classList.contains('open')) {
    bgBtn.click();
    bgBtn.focus();
  }
});

/* ── 4b. Floating Video Widget ── */
const viewVideo = document.getElementById('viewVideo');
const vwVidCard = document.getElementById('vwVidCard');
const vwFullVideo = document.getElementById('vwFullVideo');
const vwClose = document.getElementById('vwClose');
const vwMute = document.getElementById('vwMute');
const videoWidget = document.getElementById('videoWidget');

function expandWidget() {
  videoWidget.classList.add('expanded');
  vwFullVideo.currentTime = 0;
  vwFullVideo.play();
}

function collapseWidget() {
  vwFullVideo.pause();
  videoWidget.classList.remove('expanded');
  // Ensure preview video resumes playing
  viewVideo.play();
}

/* Click video card → expand in place */
vwVidCard.addEventListener('click', () => {
  if (!videoWidget.classList.contains('expanded')) {
    expandWidget();
  }
});

/* Close button */
vwClose.addEventListener('click', e => {
  e.stopPropagation();
  collapseWidget();
});

/* Mute button */
vwMute.addEventListener('click', e => {
  e.stopPropagation();
  vwFullVideo.muted = !vwFullVideo.muted;
  const icon = vwMute.querySelector('i');
  if (vwFullVideo.muted) {
    icon.className = 'ph ph-speaker-simple-x';
  } else {
    icon.className = 'ph ph-speaker-high';
  }
});

/* ESC to close */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && videoWidget.classList.contains('expanded')) {
    collapseWidget();
  }
});

/* Click outside to close */
document.addEventListener('click', e => {
  if (videoWidget.classList.contains('expanded') && !videoWidget.contains(e.target)) {
    collapseWidget();
  }
});

/* Widget scroll state — collapse into one card AFTER passing the proof section */
ScrollTrigger.create({
  trigger: '.proof',
  start: 'bottom bottom',
  onEnter: () => videoWidget.classList.add('scrolled'),
  onLeaveBack: () => videoWidget.classList.remove('scrolled'),
});

/* ── 5. Kinetic typography — GSAP ScrambleText ── */
const morphWords = ['Scale', 'Perform', 'Convert', 'Dominate'];
const morphEl = document.getElementById('morphW');
const morphAnnounce = document.getElementById('morphAnnounce');
let morphIdx = 0;

/* Initial scramble-in */
if (morphEl) {
  if (reducedMotion) {
    morphEl.textContent = morphWords[0];
    morphEl.classList.add('line-on');
  } else {
    gsap.to(morphEl, {
      delay: 1.8,
      duration: 1.2,
      scrambleText: { text: morphWords[0], chars: '01<>{}/#&$%', speed: 0.4, revealDelay: 0.3 },
      onComplete: () => morphEl.classList.add('line-on')
    });
  }
}

/* Cycling interval */
if (morphEl) {
  setInterval(() => {
    morphEl.classList.remove('line-on');
    morphIdx = (morphIdx + 1) % morphWords.length;
    if (reducedMotion) {
      morphEl.textContent = morphWords[morphIdx];
      morphEl.classList.add('line-on');
      if (morphAnnounce) morphAnnounce.textContent = morphWords[morphIdx];
    } else {
      gsap.to(morphEl, {
        duration: 1.2,
        scrambleText: { text: morphWords[morphIdx], chars: '01<>{}/#&$%', speed: 0.4, revealDelay: 0.3 },
        onComplete: () => {
          morphEl.classList.add('line-on');
          if (morphAnnounce) morphAnnounce.textContent = morphWords[morphIdx];
        }
      });
    }
  }, 3000);
}

/* ── 6. Counter utility (reused by other sections) ── */
function cnt(el, target, suffix, duration, isFloat) {
  const t0 = performance.now();
  (function tick(now) {
    const progress = Math.min((now - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (isFloat ? (target * eased).toFixed(1) : Math.round(target * eased)) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ── 7. Hero Entrance Timeline (GSAP) ── */
if (!reducedMotion) {
  const heroTL = gsap.timeline({ delay: 0.2 });

  /* Stage 1: Video + overlay + HUD fade in */
  heroTL.fromTo('.hero-video',
    { opacity: 0 },
    { opacity: 1, duration: 0.8, ease: 'power2.out' },
    0
  );
  heroTL.fromTo('.hero-video-overlay',
    { opacity: 0 },
    { opacity: 1, duration: 0.8, ease: 'power2.out' },
    0
  );
  heroTL.fromTo('.hud',
    { opacity: 0 },
    { opacity: 1, duration: 0.5, ease: 'power2.out' },
    0
  );

  /* Stage 2: HUD corners draw in (class toggle → CSS transition) */
  heroTL.add(() => {
    document.querySelector('.hud').classList.add('hud-active');
  }, 0.3);

  /* Stage 3: Badge slides in from left */
  heroTL.fromTo('.hero-badge',
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' },
    0.5
  );

  /* Stage 4: Title reveals with y-transform + blur */
  heroTL.fromTo('.hero-title-wrap',
    { opacity: 0 },
    { opacity: 1, duration: 0.01 },
    0.6
  );
  heroTL.fromTo('.hero-title > span',
    { opacity: 0, y: 40, filter: 'blur(4px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, stagger: 0.08, ease: 'power3.out' },
    0.6
  );

  /* Stage 5: Subtitle fades up */
  heroTL.fromTo('.hero-sub',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
    1.0
  );

  /* Stage 6: CTAs slide in, staggered */
  heroTL.set('.hero-btn', { opacity: 1 }, 1.2);
  heroTL.fromTo('.hero-btn .hb',
    { opacity: 0, y: 20, x: -10 },
    { opacity: 1, y: 0, x: 0, duration: 0.4, stagger: 0.12, ease: 'power3.out' },
    1.2
  );

  /* Stage 7: Trust bar fades in */
  heroTL.fromTo('.hero-trust',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
    1.5
  );

  /* Stage 8: ScrambleText starts at 1.8s (handled by delay on scramble init) */

  /* Stage 9: Scroll cue + bottom bar fade in */
  heroTL.fromTo('.scroll-cue',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
    2.0
  );
  heroTL.fromTo('.hero-bar',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
    2.0
  );

  /* Stage 9b: Video widget slides in */
  heroTL.fromTo('.video-widget',
    { opacity: 0, y: 30, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.2)' },
    2.0
  );
} else {
  /* Reduced motion: everything visible immediately */
  gsap.set('.hero-badge, .hero-title-wrap, .hero-sub, .hero-btn, .hero-trust, .scroll-cue, .hero-bar, .hero-video, .hero-video-overlay, .hud, .video-widget', { opacity: 1 });
  document.querySelector('.hud').classList.add('hud-active');
}

/* ── 8. HUD coordinate clock update ── */
const coordTL = document.getElementById('coordTL');
if (coordTL) {
  setInterval(() => {
    const ts = new Date().toISOString().slice(11, 19);
    coordTL.textContent = `SYS://SOFTIVUS.ENG.V8 [${ts}]`;
  }, 1000);
}

/* ── 10. Scroll-reveal for new sections ── */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: .08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

/* ── 11. Team stat counters (ScrollTrigger-based for pinned section) ── */
ScrollTrigger.create({
  trigger: '.team-stats-bar',
  start: 'top 80%',
  once: true,
  onEnter: () => {
    const teamStats = [
      { id: 'tsCoreTeam', v: 24, suffix: '+', float: false },
      { id: 'tsAvgExp', v: 8, suffix: '+', float: false },
      { id: 'tsTimezones', v: 6, suffix: '+', float: false },
      { id: 'tsRetention', v: 96, suffix: '%', float: false }
    ];
    teamStats.forEach((s, i) => {
      const el = document.getElementById(s.id);
      if (el) setTimeout(() => cnt(el, s.v, s.suffix, 1200, s.float), i * 80);
    });
  }
});


/* ── 11b. About stat counters ── */
initAboutStats();


/* ── 12. Proof marquee: clone tracks for seamless loop ── */
document.querySelectorAll('.proof-track').forEach(track => {
  const items = [...track.children];
  items.forEach(item => track.appendChild(item.cloneNode(true)));
});

/* ── 14. Case Studies — Card Stack Animation (v4) ── */
(function () {
  renderWorkCards();
  const stackContainer = document.querySelector('.work-section-pin-wrap');
  const cards = gsap.utils.toArray('.work-section-card');
  const cardInners = gsap.utils.toArray('.work-section-card-inner');
  const cardContents = gsap.utils.toArray('.work-section-content');
  const cardVisuals = gsap.utils.toArray('.work-section-visual');

  if (!stackContainer || !cards.length) return;

  // Initial State: Set all cards to absolute positioning within the stack
  gsap.set(cards, {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    willChange: 'transform, opacity'
  });

  // Hide inner content of all cards except the first
  gsap.set(cardInners.slice(1), { autoAlpha: 0 });

  // Set initial subtle state for first card content (optional)
  gsap.set([cardContents[0], cardVisuals[0]], {
    autoAlpha: 1,
    y: 0
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stackContainer,
      start: 'top top',
      end: `+=${cards.length * 120}%`, // Slightly more scroll space for smoother transitions
      pin: true,
      scrub: 1.5, // Increased for smoother follow-through
      invalidateOnRefresh: true,
      // markers: true, // Uncomment for debugging
    }
  });

  cards.forEach((card, i) => {
    // Animate each card away to reveal the one below it
    if (i < cards.length - 1) {
      const nextInner = cardInners[i + 1];
      const currentContent = cardContents[i];
      const currentVisual = cardVisuals[i];
      const nextContent = cardContents[i + 1];
      const nextVisual = cardVisuals[i + 1];

      // Card exit animation - flies up and fades out
      tl.to(card, {
        y: -1000,
        scale: 0.8,
        rotateX: 30,
        autoAlpha: 0, // This makes the card disappear
        ease: "power3.inOut",
        duration: 2.5
      }, i * 2.5) // Synced timing

        // Animate current content out and fade
        .to([currentContent, currentVisual], {
          y: -100,
          autoAlpha: 0, // Content also disappears
          ease: "power2.in",
          duration: 1.5
        }, i * 2.5)

        // Fade in the next card's content
        .to(nextInner, {
          autoAlpha: 1,
          ease: "power2.out",
          duration: 1.8
        }, i * 2.5 + 0) // Starts during card movement

        // Optional: Animate next card's content from below
        .fromTo([nextContent, nextVisual],
          {
            y: 100,
            autoAlpha: 0,
            scale: 1
          },
          {
            y: 0,
            autoAlpha: 1,
            ease: "power3.out",
            duration: 1.8,
            stagger: 0.1 // Content fades in slightly before visual
          },
          i * 2.5 + 0
        );
    }
  });

  // Final card subtle parallax effect (optional)
  tl.to(cards[cards.length - 1], {
    y: -50,
    scale: 0.98,
    ease: "power1.out",
    duration: 1
  }, (cards.length - 1) * 2.5 + 1);
})();


/* ── 14b. Process — Smooth Rotation Scrollytelling ── */
const procSteps = gsap.utils.toArray('.proc-step');

if (procSteps.length && !reducedMotion && window.innerWidth > 900) {
  procSteps.forEach((step) => {
    const frame = step.querySelector('.proc-frame');
    if (!frame) return;

    // Use a single timeline for all states of this step's frame
    gsap.timeline({
      scrollTrigger: {
        trigger: step,
        start: 'top 95%',
        end: 'bottom 5%',
        scrub: 1
      }
    })
      .fromTo(frame,
        { opacity: 0, rotate: -34, transformOrigin: "left center" },
        { opacity: 1, rotate: 0, ease: 'none', duration: 0.3 }
      )
      .to(frame, { opacity: 1, rotate: 0, duration: 0.4 }) // Active hold
      .to(frame, { opacity: 0, rotate: 14, ease: 'none', duration: 0.3 });
  });
} else if (procSteps.length) {
  // Mobile fallback or reduced motion
  gsap.set('.proc-frame', { opacity: 1, rotate: 0 });
}

/* ── 14c. Scrollytelling Cards (New Layout) ── */
(function () {
  const container = document.querySelector('.section.is-cases-new');
  const items = gsap.utils.toArray('.cases-cards-left-item');
  const ellipse = document.querySelector('.rotate-ellipse-2');
  const images = gsap.utils.toArray('.case-rotate-img');
  const headingWrap = document.querySelector('.case--new-heading-wrap._2');

  if (!container || !items.length || !ellipse || reducedMotion || window.innerWidth <= 900) return;

  // Set initial 3D rotation
  gsap.set(ellipse, { rotateZ: -30, rotateX: 0, rotateY: 0 });

  // Initialize: hide items/images initially for the heading phase
  gsap.set(images, { opacity: 0 });
  items.forEach(item => item.classList.remove('active'));

  // Main timeline for the pinned section
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.height-cases',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      pin: true,
      pinSpacing: false,
      onUpdate: (self) => {
        // threshold: first 20% for heading transition
        const threshold = 0.2;
        const p = self.progress;

        if (p < threshold) {
          items.forEach(item => item.classList.remove('active'));
          images.forEach(img => gsap.to(img, { opacity: 0, duration: 0.3, overwrite: 'auto' }));
          return;
        }

        // Remap progress for the items
        const itemP = (p - threshold) / (1 - threshold);
        const activeIdx = Math.min(Math.floor(itemP * items.length), items.length - 1);

        items.forEach((item, index) => {
          if (index === activeIdx) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });

        images.forEach((img, index) => {
          if (index === activeIdx) {
            gsap.to(img, { opacity: 1, duration: 0.5, overwrite: 'auto' });
          } else {
            gsap.to(img, { opacity: 0, duration: 0.5, overwrite: 'auto' });
          }
        });
      }
    }
  });

  tl.from('.card-2', {
    y: '-100vh',
    x: '30vw',
    autoAlpha: 0,
    duration: 0.8,
    ease: 'power2.inOut',
    immediateRender: false
  }, 0);
  // 1. Heading slides out (first part of scroll)
  tl.to(headingWrap, {
    yPercent: -100,
    autoAlpha: 0,
    duration: 1,
    ease: 'power2.inOut'
  }, 0);

  // 2. Content moves up (starts slightly after heading begins)
  tl.to('.cards-cases-left-wrap', {
    y: '-200vh',
    ease: 'none',
    duration: 3
  }, 0.4);

  tl.to('.cards-cases', {
    y: '-40vh', // This will move the red box itself up during the scroll
    ease: 'none',
    duration: 1,
    scrub: true
  }, 0);

  // 3. Ellipse rotation (sync with movement)
  tl.to(ellipse, {
    rotateZ: 14,
    ease: 'none',
    duration: 3
  }, 0.4);

})();

/* ── 14d. Team — Spotlight Carousel ── */
(function () {
  const teamPin = document.querySelector('.team-pin');
  const members = gsap.utils.toArray('.team-member');
  if (!teamPin || !members.length) return;

  const isMobile = window.innerWidth <= 900;
  const memberCount = members.length;

  /* Mobile: simple scroll reveals, no pinning */
  if (isMobile || reducedMotion) {
    if (!reducedMotion) {
      members.forEach(m => revealIO.observe(m));
    }
    return;
  }

  /* Desktop: Full pinned spotlight carousel */
  const progressFill = document.getElementById('teamProgressFill');
  const dots = gsap.utils.toArray('.team-dot');
  const announcer = document.getElementById('teamAnnounce');

  const totalScroll = window.innerHeight * memberCount;

  /* First member visible initially */
  members[0].style.opacity = '1';
  members[0].style.pointerEvents = 'auto';

  const teamTL = gsap.timeline({
    scrollTrigger: {
      trigger: teamPin,
      start: 'top top',
      end: () => '+=' + totalScroll,
      pin: true,
      scrub: 0.8,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const current = Math.min(Math.floor(self.progress * memberCount), memberCount - 1);
        if (progressFill) progressFill.style.height = (self.progress * 100) + '%';
        dots.forEach((d, i) => {
          d.classList.toggle('active', i === current);
          d.classList.toggle('visited', i < current);
        });
        if (announcer && announcer.dataset.last !== String(current)) {
          announcer.dataset.last = String(current);
          announcer.textContent = members[current].dataset.memberName;
        }
      }
    }
  });

  /* Build timeline: each member enters → holds → exits */
  members.forEach((member, i) => {
    const avatar = member.querySelector('.team-avatar-lg');
    const name = member.querySelector('.team-name');
    const role = member.querySelector('.team-role');
    const bio = member.querySelector('.team-bio');
    const specs = member.querySelectorAll('.team-specs li');

    /* ENTRANCE */
    const enterAt = i === 0 ? 0 : i - 0.35;
    if (i > 0) {
      teamTL.fromTo(member, { opacity: 0 }, {
        opacity: 1, duration: 0.2, ease: 'power2.inOut',
        onStart: () => { member.style.pointerEvents = 'auto'; }
      }, enterAt);
    }
    teamTL.fromTo(avatar, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out' }, enterAt + (i === 0 ? 0 : 0.05));
    teamTL.fromTo(name, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }, enterAt + (i === 0 ? 0.05 : 0.1));
    teamTL.fromTo(role, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' }, enterAt + (i === 0 ? 0.1 : 0.15));
    teamTL.fromTo(bio, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, enterAt + (i === 0 ? 0.15 : 0.2));
    teamTL.fromTo(specs, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.15, stagger: 0.03, ease: 'power2.out' }, enterAt + (i === 0 ? 0.2 : 0.25));

    /* EXIT (skip for last member) */
    if (i < memberCount - 1) {
      const exitAt = i + 0.65;
      teamTL.to(specs, { opacity: 0, x: 12, duration: 0.1, stagger: 0.02, ease: 'power2.in' }, exitAt);
      teamTL.to(bio, { opacity: 0, y: -8, duration: 0.1, ease: 'power2.in' }, exitAt + 0.05);
      teamTL.to(role, { opacity: 0, duration: 0.1, ease: 'power2.in' }, exitAt + 0.08);
      teamTL.to(name, { opacity: 0, x: 20, duration: 0.12, ease: 'power2.in' }, exitAt + 0.1);
      teamTL.to(avatar, { scale: 1.1, opacity: 0, duration: 0.15, ease: 'power2.in' }, exitAt + 0.12);
      teamTL.to(member, {
        opacity: 0, duration: 0.15, ease: 'power2.inOut',
        onComplete: () => { member.style.pointerEvents = 'none'; }
      }, exitAt + 0.15);
    }
  });

  /* Dot click → scroll to that member */
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const st = teamTL.scrollTrigger;
      const target = st.start + (st.end - st.start) * (i / memberCount);
      smoother ? smoother.scrollTo(target, true) : window.scrollTo({ top: target, behavior: 'smooth' });
    });
  });
})();

/* ── 14d. Testimonials — Signal Transmission Slider ── */
(function () {
  const slider = document.querySelector('.testi-slider');
  if (!slider) return;

  const slides = gsap.utils.toArray('.testi-slide');
  const dots = gsap.utils.toArray('.testi-dot');
  const prevBtn = slider.querySelector('.testi-arrow--prev');
  const nextBtn = slider.querySelector('.testi-arrow--next');
  const announcer = document.getElementById('testiAnnounce');

  const SLIDE_COUNT = slides.length;
  const AUTO_INTERVAL = 6000;
  let current = 0;
  let autoTimer = null;
  let isAnimating = false;
  let progressAnim = null;

  function getSlideEls(slide) {
    return {
      quoteMark: slide.querySelector('.testi-quote-mark'),
      quoteText: slide.querySelector('.testi-quote-text'),
      counter: slide.querySelector('.testi-slide-counter'),
      authorCard: slide.querySelector('.testi-author-card'),
      scanLine: slide.querySelector('.testi-scan-line'),
    };
  }

  function goTo(nextIdx, direction) {
    if (isAnimating || nextIdx === current) return;
    isAnimating = true;

    const outSlide = slides[current];
    const inSlide = slides[nextIdx];
    const outEls = getSlideEls(outSlide);
    const inEls = getSlideEls(inSlide);
    const dir = direction || (nextIdx > current ? 1 : -1);

    if (reducedMotion) {
      outSlide.classList.remove('active');
      outSlide.setAttribute('aria-hidden', 'true');
      outSlide.style.opacity = '0';
      outSlide.style.pointerEvents = 'none';
      inSlide.classList.add('active');
      inSlide.setAttribute('aria-hidden', 'false');
      inSlide.style.opacity = '1';
      inSlide.style.pointerEvents = 'auto';
      inSlide.style.position = 'relative';
      current = nextIdx;
      updateDots();
      announce();
      isAnimating = false;
      return;
    }

    inSlide.style.position = 'absolute';
    inSlide.style.opacity = '1';
    inSlide.style.pointerEvents = 'none';

    const tl = gsap.timeline({
      onComplete: () => {
        outSlide.classList.remove('active');
        outSlide.setAttribute('aria-hidden', 'true');
        outSlide.style.opacity = '0';
        outSlide.style.pointerEvents = 'none';
        outSlide.style.position = 'absolute';
        inSlide.classList.add('active');
        inSlide.setAttribute('aria-hidden', 'false');
        inSlide.style.pointerEvents = 'auto';
        inSlide.style.position = 'relative';
        inSlide.style.clipPath = 'none';
        current = nextIdx;
        updateDots();
        announce();
        isAnimating = false;
      }
    });

    /* Exit animation */
    tl.to(outEls.quoteText, { opacity: 0, x: -30 * dir, duration: 0.35, ease: 'power2.in' }, 0);
    tl.to(outEls.quoteMark, { opacity: 0, scale: 0.8, duration: 0.25, ease: 'power2.in' }, 0);
    tl.to(outEls.authorCard, { opacity: 0, y: 20 * dir, duration: 0.3, ease: 'power2.in' }, 0.05);
    tl.to(outEls.counter, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
    if (outEls.scanLine) tl.to(outEls.scanLine, { opacity: 0, duration: 0.2 }, 0);

    /* Clip-path wipe */
    tl.to(outSlide, {
      clipPath: dir > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
      duration: 0.5, ease: 'power3.inOut'
    }, 0.15);
    tl.fromTo(inSlide,
      { clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0 0 0)', duration: 0.6, ease: 'power3.inOut' },
      0.3);

    /* Entrance animation */
    tl.fromTo(inEls.quoteMark, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }, 0.5);

    const targetText = inEls.quoteText.textContent;
    tl.fromTo(inEls.quoteText, { opacity: 0, x: 30 * dir }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, 0.5);
    tl.to(inEls.quoteText, {
      duration: 1.0,
      scrambleText: { text: targetText, chars: '01<>{}/#&$%', speed: 0.6, revealDelay: 0.2 }
    }, 0.55);

    tl.fromTo(inEls.counter, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0.6);
    tl.fromTo(inEls.authorCard, { opacity: 0, y: -20 * dir }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.65);
    if (inEls.scanLine) tl.fromTo(inEls.scanLine, { opacity: 0 }, { opacity: 0.15, duration: 0.3 }, 0.8);
  }

  function updateDots() {
    dots.forEach((dot, i) => {
      const isActive = i === current;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    resetAutoProgress();
  }

  function announce() {
    if (!announcer) return;
    const slide = slides[current];
    const name = slide.querySelector('.testi-name')?.textContent || '';
    const role = slide.querySelector('.testi-role')?.textContent || '';
    announcer.textContent = 'Testimonial ' + (current + 1) + ' of ' + SLIDE_COUNT + ': ' + name + ', ' + role;
  }

  function resetAutoProgress() {
    if (progressAnim) progressAnim.kill();
    if (autoTimer) clearTimeout(autoTimer);

    dots.forEach(dot => {
      const circle = dot.querySelector('circle');
      if (circle) gsap.set(circle, { strokeDashoffset: 62.83 });
    });

    const activeDot = dots[current];
    const circle = activeDot?.querySelector('circle');
    if (circle && !reducedMotion) {
      progressAnim = gsap.to(circle, {
        strokeDashoffset: 0,
        duration: AUTO_INTERVAL / 1000,
        ease: 'none'
      });
    }

    autoTimer = setTimeout(() => {
      goTo((current + 1) % SLIDE_COUNT, 1);
    }, AUTO_INTERVAL);
  }

  function pauseAuto() {
    if (autoTimer) clearTimeout(autoTimer);
    if (progressAnim) progressAnim.pause();
  }

  function resumeAuto() {
    if (progressAnim) progressAnim.resume();
    const remaining = progressAnim
      ? (1 - progressAnim.progress()) * AUTO_INTERVAL
      : AUTO_INTERVAL;
    autoTimer = setTimeout(() => {
      goTo((current + 1) % SLIDE_COUNT, 1);
    }, remaining);
  }

  /* Dot click */
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      pauseAuto();
      goTo(i);
      resetAutoProgress();
    });
  });

  /* Arrow click */
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      pauseAuto();
      goTo((current - 1 + SLIDE_COUNT) % SLIDE_COUNT, -1);
      resetAutoProgress();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      pauseAuto();
      goTo((current + 1) % SLIDE_COUNT, 1);
      resetAutoProgress();
    });
  }

  /* Keyboard navigation */
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      pauseAuto();
      goTo((current - 1 + SLIDE_COUNT) % SLIDE_COUNT, -1);
      resetAutoProgress();
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      pauseAuto();
      goTo((current + 1) % SLIDE_COUNT, 1);
      resetAutoProgress();
    }
  });

  /* Pause on hover/focus */
  slider.addEventListener('mouseenter', pauseAuto);
  slider.addEventListener('mouseleave', resumeAuto);
  slider.addEventListener('focusin', pauseAuto);
  slider.addEventListener('focusout', resumeAuto);

  /* Pause when tab hidden */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAuto();
    else resumeAuto();
  });

  /* Initialize non-active slides */
  slides.forEach((slide, i) => {
    if (i !== 0) {
      slide.style.opacity = '0';
      slide.style.pointerEvents = 'none';
    }
  });

  resetAutoProgress();
})();

/* ── 15. Service card accordion expand ── */
document.querySelectorAll('.svc-card').forEach(card => {
  const toggle = card.querySelector('.svc-toggle');
  const toggleText = toggle?.querySelector('span');

  function expand() {
    const current = document.querySelector('.svc-card.expanded');
    if (current && current !== card) collapseCard(current);
    card.classList.add('expanded');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (toggleText) toggleText.textContent = 'Close';
  }

  function collapseCard(target) {
    target = target || card;
    target.classList.remove('expanded');
    const t = target.querySelector('.svc-toggle');
    const tt = t?.querySelector('span');
    if (t) t.setAttribute('aria-expanded', 'false');
    if (tt) tt.textContent = 'View Details';
  }

  card.addEventListener('click', e => {
    if (e.target.closest('.svc-tag')) return;
    if (card.classList.contains('expanded')) collapseCard();
    else expand();
  });

  card.addEventListener('keydown', e => {
    if (e.key === 'Escape' && card.classList.contains('expanded')) {
      collapseCard();
      toggle?.focus();
    }
  });
});

/* ── 15b. CTA parallax video ── */
const fctaVideo = document.querySelector('.fcta-video');
if (fctaVideo && !reducedMotion) {
  gsap.fromTo(fctaVideo,
    { yPercent: 0 },
    {
      yPercent: -16,
      ease: 'none',
      scrollTrigger: {
        trigger: '.fcta',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    }
  );
}

/* ── 16. Newsletter form ── */
const engageForm = document.querySelector('.engage-form');
if (engageForm) {
  engageForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = engageForm.querySelector('.engage-input');
    const btn = engageForm.querySelector('.engage-btn');
    btn.innerHTML = 'Subscribed <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    btn.style.background = 'rgba(0,255,200,.15)';
    btn.style.color = 'var(--teal)';
    input.value = '';
    input.disabled = true;
    btn.disabled = true;
  });
}

/* ── 16b. Back to top button ── */
const footBtt = document.getElementById('footBtt');
if (footBtt) {
  footBtt.addEventListener('click', () => {
    smoother ? smoother.scrollTo(0, true) : window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── 17. Extend custom cursor to new interactive elements ── */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.svc-card,.case-panel,.proc-step,.proc-dot,.team-member-inner,.team-dot,.testi-slide,.testi-dot,.testi-arrow,.case-link,.cases-cta-btn,.svc-toggle,.fcta-btn,.foot-cta-link,.foot-links a,.proof-logo,.engage-btn,.engage-input,.foot-social,.foot-btt').forEach(el => {
    el.addEventListener('mouseenter', () => { cD.classList.add('on'); cR.classList.add('on'); });
    el.addEventListener('mouseleave', () => { cD.classList.remove('on'); cR.classList.remove('on'); });
  });
}

/* ── 18. Global Smooth Scroll for Anchor Links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();

      // Close mobile menu if open
      if (mo && mo.classList.contains('open')) {
        bgBtn.click();
      }

      // Use ScrollSmoother if available, else fallback to standard scroll
      if (smoother) {
        smoother.scrollTo(targetEl, true);
      } else {
        targetEl.scrollIntoView({
          behavior: 'smooth'
        });
      }

      // Update URL hash without jumping
      history.pushState(null, null, targetId);
    }
  });
});
