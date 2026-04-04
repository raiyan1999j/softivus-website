import { initAboutStats } from './additional.js';

export function initAboutPage(reducedMotion, smoother) {
  /* ── About Page specific logic ── */
  initAboutStats();

  /* ── data-background: set background-image from data attribute ── */
  document.querySelectorAll('[data-background]').forEach((el) => {
    const bg = el.dataset.background;
    if (bg) el.style.backgroundImage = `url(${bg})`;
  });

  /* ── Purecounter: animate stat numbers on scroll into view ── */
  const counterEls = document.querySelectorAll('.purecounter');
  if (counterEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const end = parseInt(el.dataset.purecounterEnd, 10) || 0;
          const duration = parseFloat(el.dataset.purecounterDuration) * 1000 || 1000;
          const start = performance.now();
          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            el.textContent = Math.floor(progress * end);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = end;
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );

    counterEls.forEach((el) => observer.observe(el));
  }

  /* ── Eyeball Mouse Tracking ── */
  function eyeball(event) {
    const eyes = document.querySelectorAll('.eye');
    eyes.forEach((eye) => {
      let x = eye.getBoundingClientRect().left + eye.clientWidth / 3;
      let y = eye.getBoundingClientRect().top + eye.clientHeight / 3;
      let radian = Math.atan2(event.clientX - x, event.clientY - y);
      let rotation = radian * (180 / Math.PI) * -1 + 270;
      eye.style.transform = `rotate(${rotation}deg)`;
    });
  }
  document.addEventListener('mousemove', eyeball);

  /* ── Proof Marquee: Dynamic Rendering ── */
  const logoSets = {
    ltr: [
      { name: 'lenovo', svg: '<svg viewBox="0 0 120 28" fill="currentColor" aria-label="Lenovo"><text x="0" y="22" class="svg-text-lenovo">Lenovo</text></svg>' },
      { name: 'youtube', svg: '<svg viewBox="0 0 150 28" fill="currentColor" aria-label="YouTube"><rect x="0" y="3" width="28" height="20" rx="5" /><polygon points="11,8 11,18 20,13" fill="var(--bg)" /><text x="34" y="21" class="svg-text-youtube">YouTube</text></svg>' },
      { name: 'nba', svg: '<svg viewBox="0 0 100 32" fill="currentColor" aria-label="NBA"><path d="M8 2h16c3.3 0 6 2.7 6 6v16c0 3.3-2.7 6-6 6H8c-3.3 0-6-2.7-6-6V8c0-3.3 2.7-6 6-6z" /><circle cx="16" cy="16" r="8" fill="none" stroke="var(--bg)" stroke-width="1.5" /><line x1="16" y1="8" x2="16" y2="24" stroke="var(--bg)" stroke-width="1" /><text x="38" y="24" class="svg-text-nba">NBA</text></svg>' },
      { name: 'aud', svg: '<svg viewBox="0 0 170 32" fill="currentColor" aria-label="AUD"><text x="0" y="24" class="svg-text-aud">AUD</text><line x1="78" y1="4" x2="78" y2="28" stroke="currentColor" stroke-width="1.5" /><text x="86" y="12" class="svg-text-aud-sm">AMERICAN</text><text x="86" y="20" class="svg-text-aud-sm">UNIVERSITY</text><text x="86" y="28" class="svg-text-aud-sm">IN DUBAI</text></svg>' },
      {
        name: 'dribbble',
        svg: '<svg viewBox="0 0 140 28" fill="currentColor" aria-label="Dribbble"><circle cx="14" cy="14" r="12" fill="none" stroke="currentColor" stroke-width="2.5" /><path d="M4 20c6-2 12-8 14-18" fill="none" stroke="currentColor" stroke-width="2" /><path d="M10 2c2 8 2 16-2 24" fill="none" stroke="currentColor" stroke-width="2" /><path d="M2 14c8 0 16-2 24-6" fill="none" stroke="currentColor" stroke-width="2" /><text x="32" y="21" class="svg-text-dribbble">Dribbble</text></svg>',
      },
      { name: 'lexus', svg: '<svg viewBox="0 0 100 28" fill="currentColor" aria-label="Lexus"><text x="0" y="22" class="svg-text-lexus">LEXUS</text></svg>' },
    ],
    rtl: [
      {
        name: 'toyota',
        svg: '<svg viewBox="0 0 140 36" fill="currentColor" aria-label="Toyota"><ellipse cx="28" cy="14" rx="26" ry="13" fill="none" stroke="currentColor" stroke-width="2" /><ellipse cx="28" cy="14" rx="16" ry="9" fill="none" stroke="currentColor" stroke-width="2" /><ellipse cx="28" cy="14" rx="8" ry="13" fill="none" stroke="currentColor" stroke-width="2" /><text x="0" y="34" class="svg-text-toyota">TOYOTA</text></svg>',
      },
      { name: 'near', svg: '<svg viewBox="0 0 100 28" fill="currentColor" aria-label="Near"><path d="M4 22V6l6 8V6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><text x="22" y="22" class="svg-text-near">near</text></svg>' },
      { name: 'pampers', svg: '<svg viewBox="0 0 140 28" fill="currentColor" aria-label="Pampers"><path d="M16 4c-3 0-7 4-7 10s4 10 7 10c2 0 3.5-1 4.5-3 1 2 2.5 3 4.5 3 3 0 7-4 7-10S28 4 25 4c-2 0-3.5 1-4.5 3C19.5 5 18 4 16 4z" /><text x="36" y="21" class="svg-text-pampers">Pampers</text></svg>' },
      {
        name: 'ccc',
        svg: '<svg viewBox="0 0 200 36" fill="currentColor" aria-label="California Community Colleges"><circle cx="16" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="2" /><text x="16" y="22" font-family="Arial,sans-serif" font-weight="700" font-size="14" text-anchor="middle">C</text><text x="36" y="14" class="svg-text-california">California</text><text x="36" y="24" class="svg-text-california">Community</text><text x="36" y="34" class="svg-text-california">Colleges</text></svg>',
      },
      { name: 'mit', svg: '<svg viewBox="0 0 60 28" fill="currentColor" aria-label="MIT"><text x="0" y="24" class="svg-text-mit">MIT</text></svg>' },
      { name: 'hp', svg: '<svg viewBox="0 0 40 40" fill="currentColor" aria-label="HP"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="2.5" /><text x="20" y="27" text-anchor="middle" class="svg-text-hp">hp</text></svg>' },
    ],
  };

  const renderTrack = (track, logos) => {
    if (!track) return;
    track.innerHTML = ''; // Clear existing
    // Create base set
    const fragment = document.createDocumentFragment();
    logos.forEach(({ svg }) => {
      const logoDiv = document.createElement('div');
      logoDiv.className = 'proof-logo';
      logoDiv.innerHTML = svg;
      fragment.appendChild(logoDiv);
    });
    track.appendChild(fragment);

    // Duplicate for seamless scroll
    const items = [...track.children];
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  };

  renderTrack(document.querySelector('.proof-track--ltr'), logoSets.ltr);
  renderTrack(document.querySelector('.proof-track--rtl'), logoSets.rtl);

  /* ── Animation Logic Ported from agntix ── */
  if (typeof gsap !== 'undefined') {
    // tp_fade_anim
    gsap.utils.toArray('.tp_fade_anim').forEach((item) => {
      let tp_fade_offset = item.getAttribute('data-fade-offset') || 40,
        tp_duration_value = item.getAttribute('data-duration') || 0.75,
        tp_fade_direction = item.getAttribute('data-fade-from') || 'bottom',
        tp_onscroll_value = item.getAttribute('data-on-scroll') || 1,
        tp_delay_value = item.getAttribute('data-delay') || 0.15,
        tp_ease_value = item.getAttribute('data-ease') || 'power2.out',
        tp_anim_setting = {
          opacity: 0,
          ease: tp_ease_value,
          duration: tp_duration_value,
          delay: tp_delay_value,
          x: tp_fade_direction == 'left' ? -tp_fade_offset : tp_fade_direction == 'right' ? tp_fade_offset : 0,
          y: tp_fade_direction == 'top' ? -tp_fade_offset : tp_fade_direction == 'bottom' ? tp_fade_offset : 0,
        };
      if (tp_onscroll_value == 1) {
        tp_anim_setting.scrollTrigger = {
          trigger: item,
          start: 'top 85%',
        };
      }
      gsap.from(item, tp_anim_setting);
    });

    // tp_text_anim & tp-text-revel-anim (Requires SplitText)
    const SplitTextPlugin = window.SplitText || null;
    if (SplitTextPlugin) {
      // tp_text_anim p
      gsap.utils.toArray('.tp_text_anim p').forEach((splitTextLine) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: splitTextLine,
            start: 'top 90%',
            duration: 2,
            end: 'bottom 60%',
            scrub: false,
            markers: false,
            toggleActions: 'play none none none',
          },
        });
        const itemSplitted = new SplitTextPlugin(splitTextLine, { type: 'lines' });
        gsap.set(splitTextLine, { perspective: 400 });
        itemSplitted.split({ type: 'lines' });
        tl.from(itemSplitted.lines, {
          duration: 1,
          delay: 0.2,
          opacity: 0,
          rotationX: -80,
          force3D: true,
          transformOrigin: 'top center -50',
          stagger: 0.1,
        });
      });

      // tp-text-revel-anim
      gsap.utils.toArray('.tp-text-revel-anim').forEach((areveal) => {
        const getAttributeValue = (attr, defaultValue) => areveal.getAttribute(attr) || defaultValue;
        const duration_value = parseFloat(getAttributeValue('data-duration', 1));
        const onscroll_value = parseInt(getAttributeValue('data-on-scroll', 1));
        const stagger_value = parseFloat(getAttributeValue('data-stagger', 0.02));
        const data_delay = parseFloat(getAttributeValue('data-delay', 0.05));
        const ease_value = getAttributeValue('data-ease', 'circ.out');

        areveal.split = new SplitTextPlugin(areveal, { type: 'lines,words,chars', linesClass: 'tp-revel-line' });
        const animationProps = {
          duration: duration_value,
          delay: data_delay,
          ease: ease_value,
          y: 80,
          stagger: stagger_value,
          opacity: 0,
        };

        if (onscroll_value === 1) {
          areveal.anim = gsap.from(areveal.split.chars, {
            scrollTrigger: {
              trigger: areveal,
              start: 'top 85%',
            },
            ...animationProps,
          });
        } else {
          areveal.anim = gsap.from(areveal.split.chars, animationProps);
        }
      });
    }
  }

  /* ── Proof Marquee: Clone items for seamless loop ── */
  document.querySelectorAll('.proof-track').forEach((track) => {
    const items = [...track.children];
    items.forEach((item) => track.appendChild(item.cloneNode(true)));
  });
}
