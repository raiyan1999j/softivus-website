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
      let x = eye.getBoundingClientRect().left + eye.clientWidth / 3;
      let y = eye.getBoundingClientRect().top + eye.clientHeight / 3;
      let radian = Math.atan2(event.clientX - x, event.clientY - y);
      let rotation = (radian * (180 / Math.PI) * -1) + 270;
      eye.style.transform = `rotate(${rotation}deg)`;
    });
  }
  document.addEventListener('mousemove', eyeball);
 
  /* ── Animation Logic Ported from agntix ── */
  if (typeof gsap !== 'undefined') {
    // tp_fade_anim
    gsap.utils.toArray(".tp_fade_anim").forEach((item) => {
      let tp_fade_offset = item.getAttribute("data-fade-offset") || 40,
        tp_duration_value = item.getAttribute("data-duration") || 0.75,
        tp_fade_direction = item.getAttribute("data-fade-from") || "bottom",
        tp_onscroll_value = item.getAttribute("data-on-scroll") || 1,
        tp_delay_value = item.getAttribute("data-delay") || 0.15,
        tp_ease_value = item.getAttribute("data-ease") || "power2.out",
        tp_anim_setting = {
          opacity: 0,
          ease: tp_ease_value,
          duration: tp_duration_value,
          delay: tp_delay_value,
          x: (tp_fade_direction == "left" ? -tp_fade_offset : (tp_fade_direction == "right" ? tp_fade_offset : 0)),
          y: (tp_fade_direction == "top" ? -tp_fade_offset : (tp_fade_direction == "bottom" ? tp_fade_offset : 0)),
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
      gsap.utils.toArray(".tp_text_anim p").forEach(splitTextLine => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: splitTextLine,
            start: 'top 90%',
            duration: 2,
            end: 'bottom 60%',
            scrub: false,
            markers: false,
            toggleActions: 'play none none none'
          }
        });
        const itemSplitted = new SplitTextPlugin(splitTextLine, { type: "lines" });
        gsap.set(splitTextLine, { perspective: 400 });
        itemSplitted.split({ type: "lines" });
        tl.from(itemSplitted.lines, {
          duration: 1,
          delay: 0.2,
          opacity: 0,
          rotationX: -80,
          force3D: true,
          transformOrigin: "top center -50",
          stagger: 0.1
        });
      });
 
      // tp-text-revel-anim
      gsap.utils.toArray(".tp-text-revel-anim").forEach(areveal => {
        const getAttributeValue = (attr, defaultValue) => areveal.getAttribute(attr) || defaultValue;
        const duration_value = parseFloat(getAttributeValue("data-duration", 1));
        const onscroll_value = parseInt(getAttributeValue("data-on-scroll", 1));
        const stagger_value = parseFloat(getAttributeValue("data-stagger", 0.02));
        const data_delay = parseFloat(getAttributeValue("data-delay", 0.05));
        const ease_value = getAttributeValue("data-ease", "circ.out");
 
        areveal.split = new SplitTextPlugin(areveal, { type: "lines,words,chars", linesClass: "tp-revel-line" });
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
  document.querySelectorAll('.proof-track').forEach(track => {
    const items = [...track.children];
    items.forEach(item => track.appendChild(item.cloneNode(true)));
  });
}
