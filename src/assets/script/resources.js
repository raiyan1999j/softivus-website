import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './purecounter.js';

export function initResourcesPage(reducedMotion, smoother) {
  /* ── Resources Page specific logic ── */

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // 1. Category Filter Interaction
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.textContent.trim();
        console.log(`[Resources] Filtering view for: ${category}`);
      });
    });
  }

  // 2. Data Attribute Handlers (Ported from agntix pattern)
  const dataBgColors = document.querySelectorAll('[data-bg-color]');
  dataBgColors.forEach(el => {
    el.style.backgroundColor = el.getAttribute('data-bg-color');
  });

  // 3. Proper Parallax Implementation
  if (!reducedMotion) {
    // Handle data-parallax elements
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    parallaxEls.forEach(el => {
      let config = { x: 0, y: 0, smoothness: 30 };
      try {
        config = JSON.parse(el.getAttribute('data-parallax') || '{}');
      } catch (e) {
        console.warn('Invalid parallax config on', el);
      }
      
      gsap.to(el, {
        x: config.x || 0,
        y: config.y || 0,
        scrollTrigger: {
          trigger: el,
          scrub: (config.smoothness || 30) / 10,
          start: 'top bottom',
          end: 'bottom top'
        }
      });
    });

    // Handle data-speed elements (if smoother effects are needed for ported imgs)
    if (smoother) {
       // ScrollSmoother handles data-speed automatically, but we can fine-tune here if needed
    }
  }

  // 4. Split Text Animations (Exactly as agntix)
  const splitTextEls = document.querySelectorAll('.tp-split-text');
  if (splitTextEls.length > 0) {
    const splitPlugin = window.SplitText || null;
    
    splitTextEls.forEach(el => {
      if (splitPlugin) {
        const split = new splitPlugin(el, {
          type: "lines,words,chars",
          linesClass: "tp-split-line"
        });

        gsap.set(el, { perspective: 400 });
        let animationProps = { opacity: 0, x: 0, y: 0 };

        if (el.classList.contains('tp-split-right')) animationProps.x = "50";
        if (el.classList.contains('tp-split-left')) animationProps.x = "-50";
        if (el.classList.contains('tp-split-up')) animationProps.y = "80";
        if (el.classList.contains('tp-split-down')) animationProps.y = "-80";

        gsap.from(split.chars, {
          scrollTrigger: { trigger: el, start: "top 90%" },
          ...animationProps,
          duration: 0.4,
          stagger: 0.02,
          opacity: 1, // Ensure visibility after animation
          x: 0,
          y: 0,
          ease: "back.out(1.7)"
        });
      } else {
        // Fallback for no SplitText
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 1,
          scrollTrigger: { trigger: el, start: "top 90%" }
        });
      }
    });
  }

  // 5. Text Reveal Animation (tp_text_anim)
  const textAnimEls = document.querySelectorAll('.tp_text_anim p');
  textAnimEls.forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 95%" }
    });
  });

  // 6. Fade In with Bounce Support
  const fadeEls = document.querySelectorAll('.tp_fade_anim');
  fadeEls.forEach(el => {
      const delay = parseFloat(el.getAttribute("data-delay")) || 0.1;
      const direction = el.getAttribute("data-fade-from") || "bottom";
      const easeAttr = el.getAttribute("data-ease") || "power4.out";
      const offset = 40;

      gsap.from(el, {
        opacity: 0,
        y: direction === "top" ? -offset : (direction === "bottom" ? offset : 0),
        x: direction === "left" ? -offset : (direction === "right" ? offset : 0),
        duration: 1.25,
        delay: delay,
        ease: easeAttr,
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true
        }
      });
  });

  // 7. Data Background Implementation
  const dataBackgrounds = document.querySelectorAll('[data-background]');
  dataBackgrounds.forEach(el => {
    const bg = el.getAttribute('data-background');
    if (bg) {
      el.style.backgroundImage = `url(${bg})`;
    }
  });

  // 8. Data BG Color Implementation
  $("[data-bg-color]").each(function() {
      $(this).css("background-color", $(this).attr("data-bg-color"));
  });

  // 9. Zoom In Animation (anim-zoomin)
  $(".anim-zoomin").each(function() {
      if (!$(this).parent().hasClass("anim-zoomin-wrap")) {
          $(this).wrap('<div class="anim-zoomin-wrap" style="overflow: hidden;"></div>');
      }
      
      let $this = $(this);
      let $asiWrap = $this.parents(".anim-zoomin-wrap");

      gsap.from($this, {
          scale: 1.2,
          autoAlpha: 0,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
              trigger: $asiWrap,
              start: "top 100%",
          }
      });
  });

  // 10. PureCounter Initialization
  if (typeof PureCounter !== 'undefined') {
      new PureCounter();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initResourcesPage();
});
