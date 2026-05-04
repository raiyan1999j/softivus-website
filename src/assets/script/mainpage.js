import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { renderWorkCards, initAboutStats, renderIndustries } from './additional.js';

export function initMainPage(reducedMotion, smoother) {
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

  /* ── 4b. Floating Video Widget ── */
  const viewVideo = document.getElementById('viewVideo');
  const vwVidCard = document.getElementById('vwVidCard');
  const vwFullVideo = document.getElementById('vwFullVideo');
  const vwClose = document.getElementById('vwClose');
  const vwMute = document.getElementById('vwMute');
  const videoWidget = document.getElementById('videoWidget');

  if (videoWidget && vwVidCard) {
    function expandWidget() {
      videoWidget.classList.add('expanded');
      if (vwFullVideo) {
        vwFullVideo.currentTime = 0;
        vwFullVideo.play();
      }
    }

    function collapseWidget() {
      if (vwFullVideo) vwFullVideo.pause();
      videoWidget.classList.remove('expanded');
      if (viewVideo) viewVideo.play();
    }

    vwVidCard.addEventListener('click', () => {
      if (!videoWidget.classList.contains('expanded')) {
        expandWidget();
      }
    });

    if (vwClose) {
      vwClose.addEventListener('click', (e) => {
        e.stopPropagation();
        collapseWidget();
      });
    }

    if (vwMute && vwFullVideo) {
      vwMute.addEventListener('click', (e) => {
        e.stopPropagation();
        vwFullVideo.muted = !vwFullVideo.muted;
        const icon = vwMute.querySelector('i');
        if (icon) {
          if (vwFullVideo.muted) {
            icon.className = 'ph ph-speaker-simple-x';
          } else {
            icon.className = 'ph ph-speaker-high';
          }
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoWidget.classList.contains('expanded')) {
        collapseWidget();
      }
    });

    document.addEventListener('click', (e) => {
      if (videoWidget.classList.contains('expanded') && !videoWidget.contains(e.target)) {
        collapseWidget();
      }
    });

    if (document.querySelector('.proof')) {
      ScrollTrigger.create({
        trigger: '.proof',
        start: 'bottom bottom',
        onEnter: () => videoWidget.classList.add('scrolled'),
        onLeaveBack: () => videoWidget.classList.remove('scrolled'),
      });
    }
  }

  /* ── 5. Kinetic typography — GSAP ScrambleText ── */
  const morphWords = ['Scale', 'Perform', 'Convert', 'Dominate'];
  const morphEl = document.getElementById('morphW');
  const morphAnnounce = document.getElementById('morphAnnounce');
  let morphIdx = 0;

  if (morphEl) {
    if (reducedMotion) {
      morphEl.textContent = morphWords[0];
      morphEl.classList.add('line-on');
    } else {
      gsap.to(morphEl, {
        delay: 1.8,
        duration: 1.2,
        scrambleText: { text: morphWords[0], chars: '01<>{}/#&$%', speed: 0.4, revealDelay: 0.3 },
        onComplete: () => morphEl.classList.add('line-on'),
      });
    }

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
          },
        });
      }
    }, 3000);
  }

  /* ── 6. Counter utility ── */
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
  if (document.querySelector('.hero')) {
    if (!reducedMotion) {
      const heroTL = gsap.timeline({ delay: 0.2 });

      heroTL.fromTo('.hero-video', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0);
      heroTL.fromTo('.hero-video-overlay', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0);
      heroTL.fromTo('.hud', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0);

      heroTL.add(() => {
        const hud = document.querySelector('.hud');
        if (hud) hud.classList.add('hud-active');
      }, 0.3);

      heroTL.fromTo('.hero-badge', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 0.5);
      heroTL.fromTo('.hero-title-wrap', { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0.6);
      heroTL.fromTo('.hero-title > span', { opacity: 0, y: 40, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, stagger: 0.08, ease: 'power3.out' }, 0.6);
      heroTL.fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 1.0);
      heroTL.set('.hero-btn', { opacity: 1 }, 1.2);
      heroTL.fromTo('.hero-btn .animated-border-box', { opacity: 0, y: 20, x: -10 }, { opacity: 1, y: 0, x: 0, duration: 0.4, stagger: 0.12, ease: 'power3.out' }, 1.2);
      heroTL.fromTo('.hero-trust', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.5);
      heroTL.fromTo('.scroll-cue', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 2.0);
      heroTL.fromTo('.video-widget', { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.2)' }, 2.0);
    } else {
      gsap.set('.hero-badge, .hero-title-wrap, .hero-sub, .hero-btn, .hero-trust, .scroll-cue, .hero-video, .hero-video-overlay, .hud, .video-widget', { opacity: 1 });
      const hud = document.querySelector('.hud');
      if (hud) hud.classList.add('hud-active');
    }
  }

  /* ── 11. Team stat counters ── */
  if (document.querySelector('.team-stats-bar')) {
    ScrollTrigger.create({
      trigger: '.team-stats-bar',
      start: 'top 80%',
      once: true,
      onEnter: () => {
        const teamStats = [
          { id: 'tsCoreTeam', v: 24, suffix: '+', float: false },
          { id: 'tsAvgExp', v: 8, suffix: '+', float: false },
          { id: 'tsTimezones', v: 6, suffix: '+', float: false },
          { id: 'tsRetention', v: 96, suffix: '%', float: false },
        ];
        teamStats.forEach((s, i) => {
          const el = document.getElementById(s.id);
          if (el) setTimeout(() => cnt(el, s.v, s.suffix, 1200, s.float), i * 80);
        });
      },
    });
  }

  /* ── 11b. About stat counters ── */
  initAboutStats();

  /* ── Stack Marquee ── */
  (function renderStackMarquee() {
    const stackData = [
      { icon: 'ph-google-logo',    label: 'Google Cloud' },
      { icon: 'ph-package',        label: 'Docker'       },
      { icon: 'ph-intersect',      label: 'Kubernetes'   },
      { icon: 'ph-brain',          label: 'OpenAI'       },
      { icon: 'ph-shopping-cart',  label: 'WooCommerce'  },
      { icon: 'ph-figma-logo',     label: 'Figma'        },
      { icon: 'ph-database',       label: 'MySQL'        },
      { icon: 'ph-file-sql',       label: 'Postgres'     },
      { icon: 'ph-database',       label: 'Oracle'       },
      { icon: 'ph-leaf',           label: 'MongoDB'      },
      { icon: 'ph-code',           label: 'React'        },
      { icon: 'ph-cpu',            label: 'Node.js'      },
    ];

    const track = document.getElementById('stackMarquee');
    if (!track) return;

    const renderItems = (items) =>
      items.map(({ icon, label }) =>
        `<div class="stack-item"><i class="ph ${icon}"></i><span>${label}</span></div>`
      ).join('');

    // render twice for seamless infinite loop
    track.innerHTML = renderItems(stackData) + renderItems(stackData);
  })();

  /* ── 12. Proof marquee ── */
  renderIndustries();
  document.querySelectorAll('.proof-track').forEach((track) => {
    const items = [...track.children];
    items.forEach((item) => track.appendChild(item.cloneNode(true)));
  });

  /* ── foot marquee: guarantee seamless infinite loop ── */
  document.querySelectorAll('.foot-marquee-track').forEach((track) => {
    track.style.animationPlayState = 'running';
  });

  /* ── 14. Case Studies — Card Stack Animation ── */
  (function () {
    renderWorkCards();
    const stackContainer = document.querySelector('.work-section-pin-wrap');
    const cards = gsap.utils.toArray('.work-section-card');
    const cardInners = gsap.utils.toArray('.work-section-card-inner');
    const cardContents = gsap.utils.toArray('.work-section-content');
    const cardVisuals = gsap.utils.toArray('.work-section-visual');

    if (!stackContainer || !cards.length) return;

    gsap.set(cards, { position: 'absolute', top: 0, left: 0, width: '100%', willChange: 'transform, opacity' });
    gsap.set(cardInners.slice(1), { autoAlpha: 0 });
    gsap.set([cardContents[0], cardVisuals[0]], { autoAlpha: 1, y: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stackContainer,
        start: 'top top',
        end: `+=${cards.length * 120}%`,
        pin: true,
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });

    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        const nextInner = cardInners[i + 1];
        const currentContent = cardContents[i];
        const currentVisual = cardVisuals[i];
        const nextContent = cardContents[i + 1];
        const nextVisual = cardVisuals[i + 1];

        tl.to(card, { y: -1000, scale: 0.8, rotateX: 30, autoAlpha: 0, ease: 'power3.inOut', duration: 2.5 }, i * 2.5)
          .to([currentContent, currentVisual], { y: -100, autoAlpha: 0, ease: 'power2.in', duration: 1.5 }, i * 2.5)
          .to(nextInner, { autoAlpha: 1, ease: 'power2.out', duration: 1.8 }, i * 2.5)
          .fromTo([nextContent, nextVisual], { y: 100, autoAlpha: 0, scale: 1 }, { y: 0, autoAlpha: 1, ease: 'power3.out', duration: 1.8, stagger: 0.1 }, i * 2.5);
      }
    });

    tl.to(cards[cards.length - 1], { y: -50, scale: 0.98, ease: 'power1.out', duration: 1 }, (cards.length - 1) * 2.5 + 1);
  })();

  /* ── 14b. Process — Smooth Rotation Scrollytelling ── */
  const procSteps = gsap.utils.toArray('.proc-step');
  if (procSteps.length && !reducedMotion && window.innerWidth > 900) {
    procSteps.forEach((step) => {
      const frame = step.querySelector('.proc-frame');
      if (!frame) return;
      gsap
        .timeline({ scrollTrigger: { trigger: step, start: 'top 95%', end: 'bottom 5%', scrub: 1 } })
        .fromTo(frame, { opacity: 0, rotate: -34, transformOrigin: 'left center' }, { opacity: 1, rotate: 0, ease: 'none', duration: 0.3 })
        .to(frame, { opacity: 1, rotate: 0, duration: 0.4 })
        .to(frame, { opacity: 0, rotate: 14, ease: 'none', duration: 0.3 });
    });
  } else if (procSteps.length) {
    gsap.set('.proc-frame', { opacity: 1, rotate: 0 });
  }

  /* ── 14c. Scrollytelling Cards (New Layout) ── */
  (function () {
    const container = document.querySelector('.section.is-cases-new');
    if (!container || reducedMotion) return;

    const mm = gsap.matchMedia();
    const items = gsap.utils.toArray('.cases-cards-left-item');
    const ellipse = document.querySelector('.rotate-ellipse-2');
    const images = gsap.utils.toArray('.case-rotate-img');
    const headingWrap = document.querySelector('.case--new-heading-wrap._2');

    if (!items.length || !ellipse) return;

    mm.add('(min-width: 901px)', () => {
      gsap.set(ellipse, { rotateZ: -30, rotateX: 0, rotateY: 0 });
      gsap.set(images, { opacity: 0 });
      items.forEach((item) => item.classList.remove('active'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.height-cases',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: true,
          pinSpacing: false,
          onUpdate: (self) => {
            const threshold = 0.2;
            const p = self.progress;
            if (p < threshold) {
              items.forEach((item) => item.classList.remove('active'));
              images.forEach((img) => gsap.to(img, { opacity: 0, duration: 0.3, overwrite: 'auto' }));
              return;
            }
            const itemP = (p - threshold) / (1 - threshold);
            const activeIdx = Math.min(Math.floor(itemP * items.length), items.length - 1);
            items.forEach((item, index) => item.classList.toggle('active', index === activeIdx));
            images.forEach((img, index) => gsap.to(img, { opacity: index === activeIdx ? 1 : 0, duration: 0.5, overwrite: 'auto' }));
          },
        },
      });

      tl.from('.card-2', { y: '-100vh', x: '30vw', autoAlpha: 0, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, 0);
      tl.to(headingWrap, { yPercent: -100, autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, 0);
      tl.to('.cards-cases-left-wrap', { y: '-200vh', ease: 'none', duration: 3 }, 0.4);
      tl.to('.cards-cases', { y: '-40vh', ease: 'none', duration: 1, scrub: true }, 0);
      tl.to(ellipse, { rotateZ: 14, ease: 'none', duration: 3 }, 0.4);

      return () => {
        // Cleanup if needed, though matchMedia handles most of it
        items.forEach((item) => item.classList.remove('active'));
        gsap.set(images, { opacity: 0 });
      };
    });
  })();

  /* ── 14d. Team — Spotlight Carousel ── */
  (function () {
    const teamPin = document.querySelector('.team-pin');
    const members = gsap.utils.toArray('.team-member');
    if (!teamPin || !members.length) return;

    const isMobile = window.innerWidth <= 900;
    const memberCount = members.length;

    if (isMobile || reducedMotion) return;

    const progressFill = document.getElementById('teamProgressFill');
    const dots = gsap.utils.toArray('.team-dot');
    const announcer = document.getElementById('teamAnnounce');
    const totalScroll = window.innerHeight * memberCount;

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
          if (progressFill) progressFill.style.height = self.progress * 100 + '%';
          dots.forEach((d, i) => {
            d.classList.toggle('active', i === current);
            d.classList.toggle('visited', i < current);
          });
          if (announcer && announcer.dataset.last !== String(current)) {
            announcer.dataset.last = String(current);
            announcer.textContent = members[current].dataset.memberName;
          }
        },
      },
    });

    members.forEach((member, i) => {
      const avatar = member.querySelector('.team-avatar-lg');
      const name = member.querySelector('.team-name');
      const role = member.querySelector('.team-role');
      const bio = member.querySelector('.team-bio');
      const specs = member.querySelectorAll('.team-specs li');
      const enterAt = i === 0 ? 0 : i - 0.35;

      if (i > 0)
        teamTL.fromTo(
          member,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.2,
            ease: 'power2.inOut',
            onStart: () => {
              member.style.pointerEvents = 'auto';
            },
          },
          enterAt
        );
      teamTL.fromTo(avatar, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out' }, enterAt + (i === 0 ? 0 : 0.05));
      teamTL.fromTo(name, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }, enterAt + (i === 0 ? 0.05 : 0.1));
      teamTL.fromTo(role, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' }, enterAt + (i === 0 ? 0.1 : 0.15));
      teamTL.fromTo(bio, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, enterAt + (i === 0 ? 0.15 : 0.2));
      teamTL.fromTo(specs, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.15, stagger: 0.03, ease: 'power2.out' }, enterAt + (i === 0 ? 0.2 : 0.25));

      if (i < memberCount - 1) {
        const exitAt = i + 0.65;
        teamTL
          .to(specs, { opacity: 0, x: 12, duration: 0.1, stagger: 0.02, ease: 'power2.in' }, exitAt)
          .to(bio, { opacity: 0, y: -8, duration: 0.1, ease: 'power2.in' }, exitAt + 0.05)
          .to(role, { opacity: 0, duration: 0.1, ease: 'power2.in' }, exitAt + 0.08)
          .to(name, { opacity: 0, x: 20, duration: 0.12, ease: 'power2.in' }, exitAt + 0.1)
          .to(avatar, { scale: 1.1, opacity: 0, duration: 0.15, ease: 'power2.in' }, exitAt + 0.12)
          .to(
            member,
            {
              opacity: 0,
              duration: 0.15,
              ease: 'power2.inOut',
              onComplete: () => {
                member.style.pointerEvents = 'none';
              },
            },
            exitAt + 0.15
          );
      }
    });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        const st = teamTL.scrollTrigger;
        const target = st.start + (st.end - st.start) * (i / memberCount);
        smoother ? smoother.scrollTo(target, true) : window.scrollTo({ top: target, behavior: 'smooth' });
      });
    });
  })();

  /* ── 14e. Testimonials — Floating Cards Scroll Animation ── */
  (function () {
    if (reducedMotion) return;
    if (window.innerWidth <= 767) return;

    const trigger = document.querySelector('.custom-trigger');
    const cards   = document.querySelectorAll('.t-card');
    if (!trigger || !cards.length) return;

    cards.forEach(function (card) {
      gsap.from(card, {
        scrollTrigger: {
          trigger:  trigger,
          start:    'top bottom',
          end:      'center center',
          scrub:    1,
          markers:  false,
        },
        x:         parseFloat(card.dataset.mx)   || 0,
        y:         parseFloat(card.dataset.my)   || 0,
        rotation:  parseFloat(card.dataset.mrot) || 0,
        autoAlpha: 0,
        ease:      'none',
      });
    });
  })();

  /* ── 15. Service card accordion expand ── */
  document.querySelectorAll('.svc-card').forEach((card) => {
    const toggle = card.querySelector('.svc-toggle');
    const toggleText = toggle?.querySelector('span');
    function expand() {
      const current = document.querySelector('.svc-card.expanded');
      if (current && current !== card) current.classList.remove('expanded');
      card.classList.add('expanded');
      if (toggleText) toggleText.textContent = 'Close';
    }
    function collapse() {
      card.classList.remove('expanded');
      if (toggleText) toggleText.textContent = 'View Details';
    }
    card.addEventListener('click', (e) => {
      if (card.classList.contains('expanded')) collapse();
      else expand();
    });
  });

  /* ── 15b. CTA parallax video ── */
  const fctaVideo = document.querySelector('.fcta-video');
  if (fctaVideo && !reducedMotion) {
    gsap.fromTo(fctaVideo, { yPercent: 0 }, { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.fcta', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ── 16. pxl-footer scroll animations + marquee (from footer.html script block) ── */
  (function () {
    var DEFAULT_SPACE = 180;

    function getCustomSpace(el) {
      var v = parseInt(el.dataset.customSpace, 10);
      return isNaN(v) ? DEFAULT_SPACE : v;
    }

    function getCustomSpaceXY(el) {
      var x = parseInt(el.dataset.customSpace, 10);
      var y = parseInt(el.dataset.customSpaceY, 10);
      x = isNaN(x) ? DEFAULT_SPACE : x;
      y = isNaN(y) ? x : y;
      return { x: x, y: y };
    }

    if (!reducedMotion) {
      // .pxl-scroll-left-r
      document.querySelectorAll('.pxl-scroll-left-r').forEach(function (item) {
        var space = getCustomSpace(item);
        gsap.fromTo(item, { x: -Math.abs(space) }, {
          x: 0, ease: 'none',
          scrollTrigger: { trigger: item, start: 'top bottom', end: 'top center', scrub: 1 },
        });
      });

      // .pxl-scroll-right-l
      document.querySelectorAll('.pxl-scroll-right-l').forEach(function (item) {
        var space = getCustomSpace(item);
        gsap.fromTo(item, { x: Math.abs(space) }, {
          x: 0, ease: 'none',
          scrollTrigger: { trigger: item, start: 'top bottom', end: 'top center', scrub: 1 },
        });
      });

      // .pxl-scroll-up-down
      document.querySelectorAll('.pxl-scroll-up-down').forEach(function (item) {
        var space = getCustomSpace(item);
        gsap.fromTo(item, { y: space }, {
          y: 0, ease: 'none',
          scrollTrigger: { trigger: item, start: 'top bottom', end: 'top center+=' + Math.abs(space), scrub: 1 },
        });
      });

      // .pxl-scroll-xy
      document.querySelectorAll('.pxl-scroll-xy').forEach(function (item) {
        var xy = getCustomSpaceXY(item);
        gsap.fromTo(item, { x: xy.x, y: xy.y }, {
          x: 0, y: 0, ease: 'none',
          scrollTrigger: { trigger: item, start: 'top bottom', end: 'top center', scrub: 1 },
        });
      });
    }

    // logo marquee — text_horizontalLoop (from footer.html)
    var marqueeItems = document.querySelectorAll('.pxl-item--marquee');
    if (marqueeItems.length) {
      var boxes = gsap.utils.toArray(marqueeItems);
      var speed = parseFloat(marqueeItems[0].getAttribute('data-speed')) || 1;
      var isReversed = marqueeItems[0].getAttribute('data-slip-type') === 'right';

      function text_horizontalLoop(items, config) {
        items = gsap.utils.toArray(items);
        config = config || {};
        var tl = gsap.timeline({
          repeat: config.repeat, paused: config.paused,
          defaults: { ease: 'none' },
          onReverseComplete: function () { tl.totalTime(tl.rawTime() + tl.duration() * 100); },
        });
        var length = items.length,
          startX = items[0].offsetLeft,
          times = [], widths = [], xPercents = [],
          pixelsPerSecond = (config.speed || 1) * 100,
          snap = config.snap === false ? function (v) { return v; } : gsap.utils.snap(config.snap || 1),
          totalWidth, curX, distanceToStart, distanceToLoop, item, i;

        gsap.set(items, {
          xPercent: function (i, el) {
            var w = (widths[i] = parseFloat(gsap.getProperty(el, 'width', 'px')));
            xPercents[i] = snap(parseFloat(gsap.getProperty(el, 'x', 'px')) / w * 100 + gsap.getProperty(el, 'xPercent'));
            return xPercents[i];
          },
        });
        gsap.set(items, { x: 0 });
        totalWidth = items[length - 1].offsetLeft + xPercents[length - 1] / 100 * widths[length - 1] - startX
          + items[length - 1].offsetWidth * gsap.getProperty(items[length - 1], 'scaleX')
          + (parseFloat(config.paddingRight) || 0);

        for (i = 0; i < length; i++) {
          item = items[i];
          curX = xPercents[i] / 100 * widths[i];
          distanceToStart = item.offsetLeft + curX - startX;
          distanceToLoop = distanceToStart + widths[i] * gsap.getProperty(item, 'scaleX');
          tl.to(item, { xPercent: snap((curX - distanceToLoop) / widths[i] * 100), duration: distanceToLoop / pixelsPerSecond }, 0)
            .fromTo(item,
              { xPercent: snap((curX - distanceToLoop + totalWidth) / widths[i] * 100) },
              { xPercent: xPercents[i], duration: (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond, immediateRender: false },
              distanceToLoop / pixelsPerSecond)
            .add('label' + i, distanceToStart / pixelsPerSecond);
          times[i] = distanceToStart / pixelsPerSecond;
        }
        tl.progress(1, true).progress(0, true);
        if (config.reversed) { tl.vars.onReverseComplete(); tl.reverse(); }
        return tl;
      }

      text_horizontalLoop(boxes, { paused: false, repeat: -1, speed: speed, reversed: isReversed });
    }

    // scroll-to-top
    document.querySelectorAll('.pxl-scroll-top2').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (smoother) {
          smoother.scrollTo(0, true);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    ScrollTrigger.refresh();
  })();

  /* ── 17. Service Panel Pinning ── */
  if (!reducedMotion) {
    const mm = gsap.matchMedia();
    const servicePanels = document.querySelectorAll('.tp-service-panel');

    if (servicePanels.length > 0) {
      mm.add(
        {
          isDesktop: '(min-width: 1200px)',
          isMobile: '(max-width: 1199px)',
        },
        (context) => {
          let { isDesktop } = context.conditions;
          const tl = gsap.timeline();

          // Responsive Offsets
          const baseOffset = isDesktop ? 130 : 60;
          const offsetIncrement = isDesktop ? 110 : 40;

          servicePanels.forEach((section, index) => {
            const topOffset = baseOffset + index * offsetIncrement;
            tl.to(section, {
              scrollTrigger: {
                trigger: section,
                pin: section,
                scrub: 1,
                start: `top ${topOffset}px`,
                end: 'bottom 120%',
                endTrigger: '.tp-service-pin',
                pinSpacing: false,
              },
            });
          });
        }
      );
    }
  }

  /* ── 18. Text Invert Animation ── */
  const invertEls = gsap.utils.toArray('.tp_text_invert');
  const SplitTextPlugin = window.SplitText || null;

  invertEls.forEach((el) => {
    if (SplitTextPlugin && el.textContent.length > 30) {
      const split = new SplitTextPlugin(el, { type: 'lines' });
      split.lines.forEach((line) => {
        el.style.background = 'none';
        el.style.webkitTextFillColor = 'inherit';
        line.classList.add('tp_text_invert_active');
        gsap.fromTo(
          line,
          { backgroundPositionX: '100%' },
          {
            backgroundPositionX: '0%',
            ease: 'none',
            scrollTrigger: {
              trigger: line,
              scrub: 1,
              start: 'top 85%',
              end: 'bottom center',
            },
          }
        );
      });
    } else {
      gsap.fromTo(
        el,
        { backgroundPositionX: '100%' },
        {
          backgroundPositionX: '0%',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            scrub: 1,
            start: 'top 85%',
            end: 'bottom center',
          },
        }
      );
    }
  });

  /* ── About rings: re-animate every time section enters view ── */
  const ringsContainer = document.querySelector('.abt-rings-container-main');
  if (ringsContainer) {
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ringsContainer.classList.remove('is-visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              ringsContainer.classList.add('is-visible');
            });
          });
        } else {
          ringsContainer.classList.remove('is-visible');
        }
      },
      { threshold: 0.15 }
    ).observe(ringsContainer);
  }
}
