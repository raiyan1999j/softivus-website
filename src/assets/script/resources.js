import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Renders the popular categories cards dynamically.
 */
function renderCategories() {
  const categories = [
    { name: 'DevOps &<br/>Infrastructure', tag: '24 resources', color: '00FFC8', bg: '0C0E28', images: ['CI%2FCD+Pipeline', 'Kubernetes', 'Terraform'] },
    { name: 'Frontend<br/>Engineering', tag: '31 resources', color: 'AEE90D', bg: '0C0E28', images: ['React+Apps', 'Vue+Nuxt', 'SvelteKit'] },
    { name: 'Backend<br/>& APIs', tag: '18 resources', color: '8892B0', bg: '0C0E28', images: ['REST+APIs', 'GraphQL', 'gRPC'] },
    { name: 'Cloud<br/>& Serverless', tag: '22 resources', color: '00FFC8', bg: '0C0E28', images: ['AWS+Lambda', 'Azure+Funcs', 'GCP+Cloud'] },
    { name: 'Data<br/>Engineering', tag: '15 resources', color: 'AEE90D', bg: '0C0E28', images: ['ETL+Pipelines', 'Spark+Kafka', 'Data+Lakes'] },
    { name: 'Security<br/>& Compliance', tag: '19 resources', color: '8892B0', bg: '0C0E28', images: ['SOC+2+Audit', 'Zero+Trust', 'Pen+Testing'] },
  ];

  const track = document.getElementById('catTrack');
  if (!track) return;

  track.innerHTML = categories
    .map((cat, i) => {
      const imgs = cat.images
        .map((txt, j) => {
          return `<img class="res-cat-card__img res-cat-card__img--${j + 1}" src="assets/resources/res-${i * 3 + j + 1}.png" alt="${txt}" loading="lazy" />`;
        })
        .join('');

      return `
        <a href="#" class="res-cat-card tp_fade_anim" data-delay="${((i % 3) + 1) * 0.1}">
          <div class="res-cat-card__content">
            <h3 class="res-cat-card__name">${cat.name}</h3>
            <span class="res-cat-card__tag">${cat.tag}</span>
            <span class="res-cat-card__arrow"><i class="ph-bold ph-arrow-up-right"></i></span>
          </div>
          <div class="res-cat-card__images">${imgs}</div>
        </a>`;
    })
    .join('');
}

/**
 * Renders the latest resources grid dynamically.
 */
function renderResourceGrids() {
  const resources = [
    {
      title: 'Microservices Patterns That Actually Scale in Production',
      excerpt: "We break down the 5 patterns we've seen work across 60+ enterprise deployments.",
      type: 'blog',
      tag: 'Blog',
      date: 'Apr 15, 2026',
      read: '8 min read',
      image: 'assets/resources/res-19.png',
      delay: 0.1,
    },
    {
      title: 'How We Built a FinTech Platform Processing $2B Monthly',
      excerpt: 'A deep dive into the architecture decisions behind a high-throughput trading platform.',
      type: 'case-study',
      tag: 'Case Study',
      date: 'Apr 10, 2026',
      read: '15 min read',
      image: 'assets/resources/res-20.png',
      delay: 0.2,
    },
    {
      title: 'GSAP ScrollTrigger Masterclass: From Zero to Hero',
      excerpt: 'Everything you need to know about creating performant scroll-driven animations.',
      type: 'tutorial',
      tag: 'Tutorial',
      date: 'Apr 5, 2026',
      read: '20 min read',
      image: 'assets/resources/res-21.png',
      delay: 0.3,
    },
    {
      title: 'The Complete Security Audit Checklist for SaaS Products',
      excerpt: 'A step-by-step framework for ensuring your SaaS product meets SOC 2 and ISO 27001 standards.',
      type: 'whitepaper',
      tag: 'Whitepaper',
      date: 'Mar 28, 2026',
      read: '12 min read',
      image: 'assets/resources/res-22.png',
      delay: 0.15,
    },
    {
      title: 'Live Coding: Building a Real-Time Dashboard in 60 Minutes',
      excerpt: 'Watch our lead engineer build a WebSocket-powered analytics dashboard from scratch.',
      type: 'video',
      tag: 'Video',
      date: 'Mar 22, 2026',
      read: 'Video · 62 min',
      image: 'assets/resources/res-23.png',
      delay: 0.25,
    },
    {
      title: 'Edge Computing in 2026: What Engineering Teams Need to Know',
      excerpt: "The edge is no longer experimental. Here's how teams are deploying at scale today.",
      type: 'blog',
      tag: 'Blog',
      date: 'Mar 18, 2026',
      read: '10 min read',
      image: 'assets/resources/res-24.png',
      delay: 0.35,
    },
    {
      title: 'HIPAA-Compliant Healthcare App Serving 500K Users',
      excerpt: 'How we designed a compliant, high-performance telehealth platform from the ground up.',
      type: 'case-study',
      tag: 'Case Study',
      date: 'Mar 12, 2026',
      read: '18 min read',
      image: 'assets/resources/res-25.png',
      delay: 0.1,
    },
    {
      title: 'Three.js for Web Developers: A Practical Introduction',
      excerpt: 'Learn to add stunning 3D experiences to your web projects without a graphics engineering degree.',
      type: 'tutorial',
      tag: 'Tutorial',
      date: 'Mar 5, 2026',
      read: '25 min read',
      image: 'assets/resources/res-26.png',
      delay: 0.2,
    },
    {
      title: 'API Design Principles for Developer-First Platforms',
      excerpt: 'The conventions and patterns that make APIs a pleasure to integrate with.',
      type: 'whitepaper',
      tag: 'Whitepaper',
      date: 'Feb 28, 2026',
      read: '14 min read',
      image: 'assets/resources/res-27.png',
      delay: 0.3,
    },
  ];

  const grids = document.querySelectorAll('.res-resources-grid');
  if (!grids.length) return;

  const htmlContent = resources
    .map((res) => {
      let badgeClass = '';
      if (res.type === 'case-study' || res.type === 'video') badgeClass = 'res-resource-card__badge--accent';
      else if (res.type === 'tutorial') badgeClass = 'res-resource-card__badge--neutral';
      else if (res.type === 'whitepaper') badgeClass = 'res-resource-card__badge--teal';

      return `
      <article class="res-resource-card tp_fade_anim" data-delay="${res.delay}" data-type="${res.type}">
        <div class="res-resource-card__image">
          <img src="${res.image}" alt="" loading="lazy" />
          <span class="res-resource-card__badge ${badgeClass}">${res.tag}</span>
        </div>
        <div class="res-resource-card__body">
          <h3 class="res-resource-card__title">${res.title}</h3>
          <p class="res-resource-card__excerpt">${res.excerpt}</p>
          <div class="res-resource-card__meta">
            <span class="res-resource-card__date">${res.date}</span>
            <span class="res-resource-card__read">${res.read}</span>
          </div>
        </div>
      </article>`;
    })
    .join('');

  grids.forEach((grid) => {
    grid.innerHTML = htmlContent;
  });
}

export function initResourcesPage(reducedMotion, smoother) {
  gsap.registerPlugin(ScrollTrigger);

  renderCategories();
  renderResourceGrids();

  if (reducedMotion) return;

  /* ── 1. Fade-in animations ── */
  const fadeEls = document.querySelectorAll('.res-hero .tp_fade_anim, ' + '.res-categories .tp_fade_anim, ' + '.res-featured .tp_fade_anim, ' + '.res-grid-section .tp_fade_anim, ' + '.res-products .tp_fade_anim, ' + '.res-cta .tp_fade_anim');

  fadeEls.forEach((el) => {
    const delay = parseFloat(el.dataset.delay) || 0.1;

    gsap.from(el, {
      autoAlpha: 0,
      y: 40,
      duration: 1.1,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  });

  /* ── 2. Filter buttons ── */
  const filterBtns = document.querySelectorAll('.res-filter-btn');
  const resourceCards = document.querySelectorAll('.res-resource-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      resourceCards.forEach((card, i) => {
        const type = card.dataset.type;
        const show = filter === 'all' || type === filter;

        if (show) {
          card.classList.remove('hidden');
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.4,
              delay: i * 0.05,
              ease: 'power2.out',
            }
          );
        } else {
          gsap.to(card, {
            autoAlpha: 0,
            y: 10,
            duration: 0.25,
            ease: 'power2.in',
            onComplete: () => card.classList.add('hidden'),
          });
        }
      });
    });
  });

  /* ── 3. Search keyboard shortcut (/) ── */
  const searchInput = document.querySelector('.res-hero__search-input');
  if (searchInput) {
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      resourceCards.forEach((card) => {
        const title = card.querySelector('.res-resource-card__title')?.textContent.toLowerCase() || '';
        const excerpt = card.querySelector('.res-resource-card__excerpt')?.textContent.toLowerCase() || '';
        const match = !query || title.includes(query) || excerpt.includes(query);

        if (match) {
          card.classList.remove('hidden');
          gsap.to(card, { autoAlpha: 1, duration: 0.3 });
        } else {
          gsap.to(card, { autoAlpha: 0.15, duration: 0.3 });
        }
      });
    });
  }

  /* ── 4. Category carousel arrows ── */
  const catTrack = document.getElementById('catTrack');
  const prevBtn = document.querySelector('.res-categories__arrow--prev');
  const nextBtn = document.querySelector('.res-categories__arrow--next');

  if (catTrack && prevBtn && nextBtn) {
    const scrollAmount = 500;

    const updateArrows = () => {
      prevBtn.disabled = catTrack.scrollLeft <= 5;
      nextBtn.disabled = catTrack.scrollLeft + catTrack.clientWidth >= catTrack.scrollWidth - 5;
    };

    prevBtn.addEventListener('click', () => {
      catTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      catTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    catTrack.addEventListener('scroll', updateArrows);
    updateArrows();
  }

  /* ── 5. Featured card image parallax ── */
  const featuredImg = document.querySelector('.res-featured__card-image img');
  if (featuredImg) {
    gsap.to(featuredImg, {
      yPercent: -8,
      scrollTrigger: {
        trigger: '.res-featured__card',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    });
  }

  /* ── 6. CTA glow orb movement ── */
  const glowOrb = document.querySelector('.res-cta__glow-orb');
  if (glowOrb) {
    gsap.to(glowOrb, {
      x: 30,
      y: -20,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  /* ── 7. Load more buttons ── */
  const loadMoreBtns = document.querySelectorAll('.res-btn-outline[id^="loadMore"]');
  loadMoreBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.innerHTML = '<span>Loading...</span> <i class="ph-bold ph-spinner-gap" style="animation: spin 1s linear infinite"></i>';
      setTimeout(() => {
        btn.innerHTML = '<span>No more resources</span> <i class="ph-bold ph-check"></i>';
        btn.disabled = true;
        btn.style.opacity = '0.4';
        btn.style.cursor = 'default';
      }, 1200);
    });
  });

  /* ── 8. Sticky Sidebar ── */
  const sidebar = document.querySelector('.res-sidebar');
  if (sidebar && window.innerWidth > 991) {
    ScrollTrigger.create({
      trigger: '.res-products',
      start: 'top 120px',
      end: 'bottom bottom',
      pin: sidebar,
      pinSpacing: false,
      onRefresh: (self) => {
        if (window.innerWidth <= 991) self.kill();
      }
    });
  }
}
