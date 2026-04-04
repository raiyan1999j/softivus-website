import { gsap } from 'gsap';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import '../css/details.css';

export function initDetailsPage(reducedMotion, smoother) {
  /* ── 1. Fade Animations (GSAP) ── */
  const fadeItems = gsap.utils.toArray('.tp_fade_anim');
  if (fadeItems.length > 0) {
    fadeItems.forEach((item) => {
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
          delay: parseFloat(tp_delay_value),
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
  }

  /* ── 2. Portfolio Slider (Swiper) ── */
  const pdSlider = document.querySelector('.tp-pd-2-active');
  if (pdSlider) {
    const pdWrapper = pdSlider.querySelector('.swiper-wrapper');
    if (pdWrapper) {
      const slideData = [
        { src: 'assets/resources/details/portfolio-details-thumb-2.png', alt: 'Slider Thumb 1' },
        { src: 'assets/resources/details/portfolio-details-thumb-3.png', alt: 'Slider Thumb 2' },
        { src: 'assets/resources/details/portfolio-details-thumb-4.png', alt: 'Slider Thumb 3' },
      ];

      // Render slides (duplicated for infinite loop consistency)
      const allSlides = [...slideData, ...slideData];
      pdWrapper.innerHTML = allSlides
        .map(
          (slide) => `
        <div class="swiper-slide">
          <div class="tp-pd-2-slider-thumb">
            <img src="${slide.src}" alt="${slide.alt}">
          </div>
        </div>
      `
        )
        .join('');
    }

    new Swiper(pdSlider, {
      modules: [Pagination],
      slidesPerView: 'auto', // Use auto to work with the CSS thumb size
      centeredSlides: true,
      loop: true,
      autoplay: false,
      spaceBetween: 40,
      speed: 1000,
      pagination: {
        el: '.tp-pd-2-dot',
        clickable: true,
      },
    });
  }
}
