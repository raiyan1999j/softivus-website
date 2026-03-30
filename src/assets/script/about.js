import { initAboutStats } from './additional.js';

export function initAboutPage(reducedMotion, smoother) {
  /* ── About Page specific logic ── */
  initAboutStats();

  /* ── data-background: set background-image from data attribute ── */
  document.querySelectorAll('[data-background]').forEach(el => {
    const bg = el.dataset.background;
    if (bg) el.style.backgroundImage = `url(${bg})`;
  });

  /* ── Purecounter: animate stat numbers on scroll into view ── */
  const counterEls = document.querySelectorAll('.purecounter');
  if (counterEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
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
    }, { threshold: 0.3 });

    counterEls.forEach(el => observer.observe(el));
  }

  /* ── Eyeball Mouse Tracking ── */
  function eyeball(event) {
    const eyes = document.querySelectorAll('.eye');
    eyes.forEach(eye => {
      // clientX/Y to get mouse pos, getBoundingClientRect for element pos
      let x = eye.getBoundingClientRect().left + eye.clientWidth / 2;
      let y = eye.getBoundingClientRect().top + eye.clientHeight / 2;
      let radian = Math.atan2(event.clientX - x, event.clientY - y);
      let rotation = (radian * (180 / Math.PI) * -1) + 270;
      eye.style.transform = `rotate(${rotation}deg)`;
    });
  }
  document.addEventListener('mousemove', eyeball);
}
