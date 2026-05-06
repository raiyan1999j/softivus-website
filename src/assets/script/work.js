import { gsap } from 'gsap';
// Slider modules removed in favor of CSS marquee and Slick
import '../css/work.css';

export function initWorkPage(reducedMotion, smoother) {
  /* ── 1. Fade Animations (GSAP) ── */
  // Redundant - now handled globally by index.js

  /* ── 2. Sliders (Dynamic Render + Slick) ── */
  const heroSliderData = ['assets/resources/work/work-1.webp', 'assets/resources/work/work-2.webp', 'assets/resources/work/work-3.webp', 'assets/resources/work/work-4.webp', 'assets/resources/work/work-5.webp', 'assets/resources/work/work-6.webp', 'assets/resources/work/work-7.webp', 'assets/resources/work/work-3.webp', 'assets/resources/work/work-4.webp', 'assets/resources/work/work-5.webp'];

  function renderHeroSlides(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const html = heroSliderData
      .map(
        (img) => `
      <div class="ai-hero-slider-item">
        <img class="w-full" src="${img}" alt="">
      </div>
    `
      )
      .join('');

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
    const track = document.getElementById('brandMarqueeTrack');
    if (!track) return;

    // Direct render + manual clone for CSS animation loop
    const html = brandData
      .map(
        (img) => `
      <div class="ai-brand-item">
        <img src="${img}" alt="Brand Logo">
      </div>
    `
      )
      .join('');

    // Set content and then duplicate it for seamless CSS scroll
    // Set content and duplicate 4 times for seamless CSS scroll on wide screens
    track.innerHTML = html + html + html + html;
  }

  /* ── 4. Project Items (Dynamic Render) ── */
  const projectData = [
    {
      id: '01',
      title: 'A clean and minimal website design for your business',
      image: 'assets/resources/work/work-1-gen.webp',
      link: 'details.html',
      categories: ['Website', 'Business'],
    },
    {
      id: '02',
      title: 'Sleek and simple modern website design template for modern business',
      image: 'assets/resources/work/work-2-gen.webp',
      link: 'details.html',
      categories: ['Website', 'Business'],
    },
    {
      id: '03',
      title: 'Minimalist and bold web design creative framework for agencies',
      image: 'assets/resources/work/work-3-gen.webp',
      link: 'details.html',
      categories: ['Website', 'Business'],
    },
    {
      id: '04',
      title: 'Modern and minimal design concept for your digital agency projects',
      image: 'assets/resources/work/work-4-gen.webp',
      link: 'details.html',
      categories: ['Website', 'Business'],
    },
  ];

  function renderProjectItems() {
    const container = document.querySelector('.crp-project-right');
    if (!container) return;

    container.innerHTML = projectData
      .map(
        (item) => `
      <div class="crp-project-item tp-panel-pin mb-40">
        <div class="crp-project-meta d-flex justify-content-between align-items-center">
            <span>${item.id}</span>
        </div>
        <div class="crp-project-thumb text-center">
            <img src="${item.image}" alt="${item.title}">
        </div> 
        <div class="crp-project-content">
            <h4 class="crp-project-title-sm mb-15"><a class="tp-line-white green"
                    href="${item.link}">${item.title}</a></h4>
            <div class="crp-project-category">
                ${item.categories.map((cat) => `<a href="#">${cat}</a>`).join('\n                ')}
            </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  /* ── 5. Featured Projects (Dynamic Render) ── */
  const featuredProjects = [
    {
      title: 'Acme Studio',
      image: 'assets/resources/work/work-1-gen.webp',
      categories: ['Product Design', 'Branding', 'Creative'],
      column: 'left',
    },
    {
      title: 'Grace Clinic',
      image: 'assets/resources/work/work-2-gen.webp',
      categories: ['Creative', 'Branding', 'Development'],
      column: 'left',
    },
    {
      title: 'Smart Cities',
      image: 'assets/resources/work/work-3-gen.webp',
      categories: ['Product Design', 'Branding', 'Creative'],
      column: 'left',
    },
    {
      title: 'Digital Farming',
      image: 'assets/resources/work/work-4-gen.webp',
      categories: ['Product Design', 'Branding', 'Creative'],
      column: 'right',
    },
    {
      title: 'Virtual Reality',
      image: 'assets/resources/work/work-5.webp',
      categories: ['Product Design', 'Branding', 'Creative'],
      column: 'right',
    },
    {
      title: 'Cloud Computing',
      image: 'assets/resources/work/work-6.webp',
      categories: ['Product Design', 'Branding', 'Creative'],
      column: 'right',
    },
  ];

  function renderFeaturedProjects() {
    const leftCol = document.querySelector('.featured-project-left');
    const rightCol = document.querySelector('.featured-project-right');
    if (!leftCol || !rightCol) return;

    const renderItem = (item) => `
      <div class="tp-project-item tp--hover-item">
          <div class="tp-project-thumb mb-[20px]">
              <a href="#" class="tp--hover-img" data-displacement="assets/img/webgl/1.jpg"
                  data-intensity="0.6" data-speedin="1" data-speedout="1">
                  <img src="${item.image}" alt="${item.title}">
              </a>
          </div>
          <h4 class="text-[22px] font-extrabold uppercase tracking-[0.04em] mb-[14px] text-white">
              <a href="#" class="tp-line-white text-inherit no-underline">${item.title}</a>
          </h4>
          <div class="flex flex-wrap gap-[8px]">
              ${item.categories
                .map(
                  (cat) => `
              <span class="text-[11px] font-semibold uppercase tracking-[0.06em] border-[1.5px] border-[#444] rounded-[50px] px-[14px] py-[5px] text-[#ccc]">
                  ${cat}
              </span>`
                )
                .join('')}
          </div>
      </div>
    `;

    leftCol.innerHTML = featuredProjects
      .filter((p) => p.column === 'left')
      .map(renderItem)
      .join('');
    rightCol.innerHTML = featuredProjects
      .filter((p) => p.column === 'right')
      .map(renderItem)
      .join('');
  }

  // Initializing Sliders
  const $ = window.jQuery;
  if ($) {
    $(document).ready(function () {
      // 1. Render All Dynamic Content
      renderHeroSlides('.ai-hero-slider-1');
      renderHeroSlides('.ai-hero-slider-2');
      renderBrandSlides();
      renderFeaturedProjects();

      // 2. Init Slick for Hero
      const slickOptions = {
        speed: 100000,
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
          { breakpoint: 480, settings: { slidesToShow: 3 } },
        ],
      };

      if ($('.ai-hero-slider-1').length > 0) {
        $('.ai-hero-slider-1').slick(slickOptions);
        $('.ai-hero-slider-2').slick(slickOptions);
      }

      // 3. Brand Area Marquee handled by CSS

      // 4. Init WebGL Hover Effects
      // Lazy-load Three.js + hover-effect only when featured projects are near viewport
      const hoverSection = document.querySelector('.tp--hover-item');
      if (hoverSection) {
        const hoverIO = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              hoverIO.disconnect();

              window.gsap = gsap;
              window.TweenMax = gsap;

              const loadScript = (src) =>
                new Promise((resolve, reject) => {
                  const s = document.createElement('script');
                  s.src = src;
                  s.onload = resolve;
                  s.onerror = reject;
                  document.body.appendChild(s);
                });

              loadScript('assets/script/three.js')
                .then(() => loadScript('assets/script/hover-effect.umd.js'))
                .then(() => {
                  if (window.hoverEffect) {
                    let hoverAnimation__do = function (t, n) {
                      let a = new hoverEffect({
                        parent: t.get(0),
                        intensity: t.data('intensity') || void 0,
                        speedIn: t.data('speedin') || void 0,
                        speedOut: t.data('speedout') || void 0,
                        easing: t.data('easing') || void 0,
                        hover: t.data('hover') || void 0,
                        image1: n.eq(0).attr('src'),
                        image2: n.eq(0).attr('src'),
                        displacementImage: t.data('displacement'),
                        imagesRatio: n[0].height / n[0].width,
                        hover: !1,
                      });
                      t.closest('.tp--hover-item')
                        .on('mouseenter', function () {
                          a.next();
                        })
                        .on('mouseleave', function () {
                          a.previous();
                        });
                    };

                    let hoverAnimation = function () {
                      $('.tp--hover-img').each(function () {
                        let n = $(this);
                        let e = n.find('img');
                        let i = e.eq(0);
                        i[0].complete
                          ? hoverAnimation__do(n, e)
                          : i.on('load', function () {
                              hoverAnimation__do(n, e);
                            });
                      });
                    };
                    hoverAnimation();
                  }
                })
                .catch((err) => console.error('Failed to load hover-effect scripts', err));
            });
          },
          { rootMargin: '400px' }
        );
        hoverIO.observe(hoverSection);
      }
    });
  }

  // Render Projects immediately to ensure GSAP can find them
  renderProjectItems();

  /* ── 4. Project Pin Animation (GSAP) ── */
  const panels = document.querySelectorAll('.tp-panel-pin');

  if (panels.length > 0 && !reducedMotion) {
    const tl = gsap.timeline();
    panels.forEach((section) => {
      // default value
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

  if ($) {
    $(document).ready(function () {
      $('[data-background]').each(function () {
        $(this).css('background-image', 'url( ' + $(this).attr('data-background') + '  )');
      });
    });
  }

  /* ── Awards Image Switcher ── */
  const swAwardThumb = document.getElementById('sw-award-thumb');
  const awardItems = document.querySelectorAll('.sw-award-item');

  if (swAwardThumb && awardItems.length > 0) {
    awardItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        let thumbClass = item.getAttribute('rel');

        swAwardThumb.className = thumbClass;

        awardItems.forEach((i) => i.classList.remove('active'));
        item.classList.add('active');

        const shapes = document.querySelectorAll('.sw-award-thumb-shape');
        shapes.forEach((shape) => shape.classList.remove('current'));

        let shapeNumber = thumbClass.split('-').pop();
        const activeShape = document.querySelector('.sw-award-thumb-shape.shape-' + shapeNumber);
        if (activeShape) activeShape.classList.add('current');
      });
    });
  }
  // 26. button bounce animation (from reference main.js) //
  if (document.querySelector('.tp-bounce-trigger')) {
    gsap.set('.tp-bounce', { y: -80, opacity: 0 });
    let mybtn = gsap.utils.toArray('.tp-bounce');
    mybtn.forEach((btn) => {
      let tp_delay_value = btn.getAttribute('data-delay') || 1;
      gsap.to(btn, {
        scrollTrigger: {
          trigger: btn.closest('.tp-bounce-trigger'),
          start: 'top center',
          markers: false,
        },
        duration: 1.5,
        delay: tp_delay_value,
        ease: 'bounce.out',
        y: 0,
        opacity: 1,
      });
    });
  }
}
