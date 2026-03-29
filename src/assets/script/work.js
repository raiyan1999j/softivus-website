import { gsap } from 'gsap';
import Swiper from 'swiper';
import { Autoplay, FreeMode } from 'swiper/modules';
import '../css/work.css';

export function initWorkPage(reducedMotion, smoother) {
  /* ── 1. Fade Animations (GSAP) ── */
  const fadeItems = gsap.utils.toArray(".tp_fade_anim");
  if (fadeItems.length > 0) {
    fadeItems.forEach((item) => {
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
          delay: parseFloat(tp_delay_value),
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
  }

  /* ── 2. Sliders (Dynamic Render + Slick) ── */
  const heroSliderData = [
    'assets/resources/work/work-1.webp',
    'assets/resources/work/work-2.webp',
    'assets/resources/work/work-3.webp',
    'assets/resources/work/work-4.webp',
    'assets/resources/work/work-5.webp',
    'assets/resources/work/work-6.webp',
    'assets/resources/work/work-7.webp',
    'assets/resources/work/work-3.webp',
    'assets/resources/work/work-4.webp',
    'assets/resources/work/work-5.webp',
  ];

  function renderHeroSlides(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const html = heroSliderData.map(img => `
      <div class="ai-hero-slider-item">
        <img class="w-full" src="${img}" alt="">
      </div>
    `).join('');

    container.innerHTML = html;
  }

  /* ── 3. Brand Area (Dynamic Render + Swiper) ── */
  const brandData = [
    'assets/resources/work/brand/brand-1.png',
    'assets/resources/work/brand/brand-2.png',
    'assets/resources/work/brand/brand-3.png',
    'assets/resources/work/brand/brand-4.png',
    'assets/resources/work/brand/brand-5.png',
    'assets/resources/work/brand/brand-6.png',
    'assets/resources/work/brand/brand-7.png',
    'assets/resources/work/brand/brand-8.png',
    'assets/resources/work/brand/brand-9.png',
    'assets/resources/work/brand/brand-10.png',
    'assets/resources/work/brand/brand-11.png',
    'assets/resources/work/brand/brand-12.png',
  ];

  function renderBrandSlides() {
    const wrapper = document.querySelector('.ai-brand-slider-active .swiper-wrapper');
    if (!wrapper) return;

    // Use two sets of images to ensure smooth infinite loop
    const fullBrandData = [...brandData, ...brandData];

    wrapper.innerHTML = fullBrandData.map(img => `
      <div class="swiper-slide w-auto">
        <div class="ai-brand-item">
          <img src="${img}" alt="Brand Logo">
        </div>
      </div>
    `).join('');
  }

  // Initializing Sliders
  const $ = window.jQuery;
  if ($) {
    $(document).ready(function () {
      // 1. Render All Dynamic Content
      renderHeroSlides('.ai-hero-slider-1');
      renderHeroSlides('.ai-hero-slider-2');
      renderBrandSlides();

      // 2. Init Slick for Hero
      const slickOptions = {
        speed: 10000,
        autoplay: true,
        autoplaySpeed: 0,
        cssEase: 'linear',
        slidesPerRow: 1,
        slidesToShow: 4,
        arrows: false,
        buttons: false,
        vertical: true,
        verticalSwiping: true,
        responsive: [
          { breakpoint: 768, settings: { slidesToShow: 3 } },
          { breakpoint: 480, settings: { slidesToShow: 3 } }
        ]
      };

      if ($('.ai-hero-slider-1').length > 0) {
        $('.ai-hero-slider-1').slick(slickOptions);
        $('.ai-hero-slider-2').slick(slickOptions);
      }

      // 3. Init Swiper for Brand (Marquee Effect)
      const brandSlider = document.querySelector('.ai-brand-slider-active');
      if (brandSlider) {
        new Swiper(brandSlider, {
          modules: [Autoplay, FreeMode],
          loop: true,
          speed: 4000,
          allowTouchMove: false,
          slidesPerView: 'auto',
          spaceBetween: 30,
          centeredSlides: false,
          freeMode: {
            enabled: true,
            momentum: false,
          },
          autoplay: {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          },
        });
      }
    });
  }

  /* ── 4. Project Pin Animation (GSAP) ── */
  let pr = gsap.matchMedia();

  pr.add("(min-width: 1199px)", () => {
    let tl = gsap.timeline();
    let panels = document.querySelectorAll('.tp-panel-pin');

    if (panels.length > 0 && !reducedMotion) {
      panels.forEach((section) => {
        // default value
        let defaultStart = "top 10%";
        let defaultEnd = "bottom 99%";

        // if attribute exists → override
        let startVal = section.dataset.start || defaultStart;
        let endVal = section.dataset.end || defaultEnd;

        tl.to(section, {
          scrollTrigger: {
            trigger: section,
            pin: section,
            scrub: 1,
            start: startVal,
            end: endVal,
            endTrigger: '.tp-panel-pin-area',
            pinSpacing: false,
            markers: false,
          }
        });
      });
    }
  });

  if ($) {
    $(document).ready(function () {
      $("[data-background]").each(function () {
        $(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
      });
    });
  }
}
