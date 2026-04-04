import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Swiper from 'swiper';
import { Autoplay, FreeMode } from 'swiper/modules';

/* ── Services Page specific logic ── */

export function initServicesPage(reducedMotion, smoother) {
  if (reducedMotion) return;

  // ── Services Data ──
  const servicesData = [
    {
      id: '01.',
      title: 'Web Design',
      description:
        'Whether you need stunning visuals for your website, captivating graphics <br /> for your marketing materials, or innovative UI/UX designs for your app, our <br /> team of experts is here to turn your vision into reality.',
      image: 'assets/resources/services/service-1.png',
      categories: ['UX Design', 'User Testing', 'Motion Design', 'Product Prototype'],
      href: 'service-details-dark.html',
    },
    {
      id: '02.',
      title: 'Product Design',
      description: 'Our product design services focus on creating intuitive and aesthetically <br /> pleasing products that resonate with your audience and stand out <br /> in the market.',
      image: 'assets/resources/services/service-2.png',
      categories: ['UX Design', 'User Testing', 'Product Prototype', 'Mobile UI', 'Sotware UI design', 'Web app design'],
      href: 'service-details-dark.html',
    },
    {
      id: '03.',
      title: 'Web Development',
      description: 'From website development and e-commerce platforms to custom <br /> software and mobile apps, our development team has the expertise to <br /> bring your ideas to life.',
      image: 'assets/resources/services/service-3.png',
      categories: ['UX Design', 'Frontend', 'Backend', 'E-commerce', 'No Code / Low Code'],
      href: 'service-details-dark.html',
    },
    {
      id: '04.',
      title: 'Branding',
      description: "It's the core of your company's identity. It guides all business decisions, <br /> ensuring a consistent and impactful presence in the market.",
      image: 'assets/resources/services/service-4.png',
      categories: ['Research & Insights', 'Unique Ways', 'Value Proposition', 'Naming', 'Verbal Identity'],
      href: 'service-details-dark.html',
    },
  ];

  // ── Rendering Logic ──
  const serviceContainer = document.querySelector('.tp-service-pin');
  if (serviceContainer) {
    serviceContainer.innerHTML = servicesData
      .map(
        (service) => `
      <div class="tp-service-item tp-service-panel">
        <div class="flex flex-wrap mx-[-15px]">
          <div class="w-full md:w-1/12 xl:w-1/6 2xl:w-1/4 px-[15px]">
            <div class="tp-service-number">
              <span>${service.id}</span>
            </div>
          </div>
          <div class="w-full md:w-7/12 xl:w-1/2 2xl:w-5/12 px-[15px]">
            <div class="tp-service-content">
              <h3 class="tp-section-title"><a class="tp_text_invert" href="${service.href}">${service.title}</a></h3>
              <p>${service.description}</p>
              <div class="tp-service-btn">
                <a href="${service.href}" class="tp-btn-black btn-red-bg">
                  <span class="tp-btn-black-filter-blur"></span>
                  <span class="tp-btn-black-filter inline-flex items-center tp-service-btn-filter">
                    <span class="tp-btn-black-text">See Our Services</span>
                    <span class="tp-btn-black-circle">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentcolor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </span>
                  </span>
                </a>
              </div>
              <div class="tp-service-category">
                ${service.categories.map((cat) => `<span>${cat}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="w-full md:w-1/3 px-[15px]">
            <div class="tp-service-thumb text-right">
              <img class="tp_fade_anim" data-fade-from="right" data-delay=".2" src="${service.image}" alt="${service.title}" />
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  // 19 .service panel animation //
  const projectpanels = document.querySelectorAll('.tp-service-panel');
  if (projectpanels.length > 0) {
    const tl = gsap.timeline();
    const baseOffset = window.innerWidth < 768 ? 80 : 150; // Smaller offset for mobile
    const offsetIncrement = window.innerWidth < 768 ? 60 : 120; // Smaller increment for mobile

    projectpanels.forEach((section, index) => {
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
          markers: false,
        },
      });
    });
  }

  // 20. panel pin section //
  const panels = document.querySelectorAll('.tp-panel-pin');
  if (panels.length > 0) {
    const tl = gsap.timeline();

    panels.forEach((section) => {
      // default values
      const defaultStart = 'top 10%';
      const defaultEnd = 'bottom 99%';

      // if attribute exists → override
      const startVal = section.dataset.start || defaultStart;
      const endVal = section.dataset.end || defaultEnd;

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
        },
      });
    });
  }

  // 2. Text Invert Animation Implementation
  const invertEls = gsap.utils.toArray('.tp_text_invert');
  const splitInvert = window.SplitText || null;

  invertEls.forEach((el) => {
    if (splitInvert && el.textContent.length > 30) {
      // For long multi-line text, apply SplitText
      const split = new splitInvert(el, { type: 'lines' });
      split.lines.forEach((line) => {
        // Ensure the child inherits the gradient mask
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
      // For single lines like headings, just animate the element itself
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

  // 35. scroll with moving text
  const movingEls = gsap.utils.toArray('.moving-text');
  if (movingEls.length > 0) {
    movingEls.forEach((section, index) => {
      const w = section.querySelector('.wrapper-text');
      if (!w) return;
      const scrollWidth = w.scrollWidth;
      const sectionWidth = section.offsetWidth;
      const [x, xEnd] = index % 2 ? [sectionWidth - scrollWidth, 0] : [0, sectionWidth - scrollWidth];

      gsap.fromTo(
        w,
        { x: x },
        {
          x: xEnd,
          scrollTrigger: {
            trigger: section,
            scrub: 0.1,
          },
        }
      );
    });
  }

  // 24. video-hover (Zooming Effect)
  const vd = gsap.matchMedia();
  vd.add('(min-width: 1199px)', () => {
    const videoArea = document.querySelector('.tp-video-area');
    if (videoArea) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: videoArea,
            scrub: 1,
            pin: true,
            start: 'top 40px',
            end: '+=100%',
          },
        })
        .to('.tp-video-thumb-wrap', {
          scale: 3.2,
          ease: 'none',
        });
    }
  });

  // 33. Brand/Text Moving Hover Transitions
  const brandMovingTops = gsap.utils.toArray('.tp-brand-wrapper');
  brandMovingTops.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      brandMovingTops.forEach((other) => other.classList.remove('active'));
      el.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      brandMovingTops.forEach((other) => {
        if (other !== el) other.classList.add('active');
      });
    });
  });

  // ── 36. IT Brand Marquee Slider Initialization ──
  const brandSliders = document.querySelectorAll('.tp-brand-active');
  if (brandSliders.length > 0) {
    brandSliders.forEach((slider) => {
      const isRtl = slider.hasAttribute('dir') && slider.getAttribute('dir') === 'rtl';
      new Swiper(slider, {
        modules: [Autoplay, FreeMode],
        rtl: isRtl, // Let Swiper know it should operate in RTL mode
        loop: true,
        freeMode: true,
        slidesPerView: 'auto',
        spaceBetween: 30,
        centeredSlides: false,
        allowTouchMove: false,
        speed: 12000,
        autoplay: {
          delay: 1,
          disableOnInteraction: false,
          reverseDirection: false, // Swiper's RTL mode will already handle the flow inversion
        },
      });
    });
  }

  // ── 37. FAQ Accordion Logic (Replacement for Bootstrap Collapse) ──
  const itAccordions = document.querySelectorAll('.it-faq-accordion');
  if (itAccordions.length > 0) {
    itAccordions.forEach((accordion) => {
      const items = accordion.querySelectorAll('.accordion-items');

      items.forEach((item, index) => {
        const button = item.querySelector('.accordion-buttons');
        const collapse = item.querySelector('.accordion-collapse');
        const body = item.querySelector('.accordion-body');
        const parentId = collapse?.getAttribute('data-bs-parent');

        // Initial setup: ensure 'show' items are visible and others are hidden
        if (collapse) {
          if (collapse.classList.contains('show')) {
            item.classList.add('faq-active');
            gsap.set(collapse, { height: 'auto', opacity: 1 });
          } else {
            gsap.set(collapse, { height: 0, opacity: 0, overflow: 'hidden' });
          }
        }

        if (button) {
          button.addEventListener('click', (e) => {
            e.preventDefault();

            const isOpening = !item.classList.contains('faq-active');

            // If it's part of a group (data-bs-parent), close others in that group
            if (isOpening && parentId) {
              const siblings = accordion.querySelectorAll('.accordion-items.faq-active');
              siblings.forEach((sib) => {
                if (sib !== item) {
                  sib.classList.remove('faq-active');
                  const sibBtn = sib.querySelector('.accordion-buttons');
                  const sibCollapse = sib.querySelector('.accordion-collapse');

                  if (sibBtn) {
                    sibBtn.classList.add('collapsed');
                    sibBtn.setAttribute('aria-expanded', 'false');
                  }

                  if (sibCollapse) {
                    gsap.to(sibCollapse, {
                      height: 0,
                      opacity: 0,
                      duration: 0.4,
                      ease: 'power2.inOut',
                      onComplete: () => {
                        sibCollapse.classList.remove('show');
                      },
                    });
                  }
                }
              });
            }

            // Toggle Current Item
            if (isOpening) {
              item.classList.add('faq-active');
              button.classList.remove('collapsed');
              button.setAttribute('aria-expanded', 'true');
              collapse.classList.add('show');
              gsap.fromTo(collapse, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.4, ease: 'power2.inOut' });
            } else {
              item.classList.remove('faq-active');
              button.classList.add('collapsed');
              button.setAttribute('aria-expanded', 'false');
              gsap.to(collapse, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: 'power2.inOut',
                onComplete: () => {
                  collapse.classList.remove('show');
                },
              });
            }
          });
        }
      });
    });
  }
}
