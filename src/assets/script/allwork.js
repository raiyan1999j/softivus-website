import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initGlobalReveals } from './index.js';

/**
 * Project Data — Centralized for easy management
 */
const projects = [
    { title: "Olivia Rivers", category: "Branding", year: "2025", img: "portfolio-thumb-1.png", tags: ["all", "branding", "marketing"] },
    { title: "Corporate Branding", category: "Agency", year: "2025", img: "portfolio-thumb-2.png", tags: ["all", "agency", "marketing", "design", "development"] },
    { title: "Mobile app", category: "Agency", year: "2025", img: "portfolio-thumb-3.png", tags: ["all", "agency", "marketing", "branding", "design", "development"] },
    { title: "Simple Logistics", category: "Agency", year: "2025", img: "portfolio-thumb-4.png", tags: ["all", "agency", "branding", "design", "development"] },
    { title: "Electro Hub", category: "Agency", year: "2025", img: "portfolio-thumb-5.png", tags: ["all", "agency", "branding"] },
    { title: "Soko Project", category: "Agency", year: "2025", img: "portfolio-thumb-6.png", tags: ["all", "agency", "branding", "design"] },
    { title: "Pastel Ladies", category: "Branding", year: "2025", img: "portfolio-thumb-7.png", tags: ["all", "branding", "marketing"] },
    { title: "Venus Rebrand", category: "Branding", year: "2025", img: "portfolio-thumb-8.png", tags: ["all", "branding", "marketing"] },
    { title: "Taller Alvarado", category: "Branding", year: "2025", img: "portfolio-thumb-9.png", tags: ["all", "branding", "marketing"] },
];

/**
 * Filter Map — Maps Tab IDs to project tags
 */
const filterMap = {
    "nav-home": "all",
    "nav-profile": "marketing",
    "nav-contact": "agency",
    "nav-four": "branding",
    "nav-five": "design",
    "nav-six": "development"
};

/**
 * Initialize All Work Page specific animations and interactions
 */
export function initAllWorkPage(reducedMotion, smoother) {
    console.log("Initializing All Work Page: Dynamic Rendering Mode...");

    gsap.registerPlugin(ScrollTrigger);

    // ── 1. Dynamic Rendering ──
    function renderGallery() {
        Object.keys(filterMap).forEach(paneId => {
            const pane = document.getElementById(paneId);
            if (!pane) return;

            const filterTag = filterMap[paneId];
            const filteredProjects = projects.filter(p => p.tags.includes(filterTag));
            
            const row = pane.querySelector('.row');
            if (row) {
                row.innerHTML = filteredProjects.map((p, index) => {
                    const delay = (index % 3) * 0.1; // Stagger effect on load
                    return `
                        <div class="col-lg-4 col-md-4 tp_fade_anim" data-delay="${delay}">
                            <div class="tp-portfolio-inner-item mb-65">
                                <div class="tp-portfolio-inner-thumb">
                                    <a href="details.html"><img src="assets/img/allwork/${p.img}" alt="${p.title}"></a>
                                </div>
                                <div class="tp-portfolio-inner-content">
                                    <h4 class="tp-portfolio-inner-title fs-30"><a href="details.html">${p.title}</a></h4>
                                    <span>${p.category} - ${p.year}</span>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        });

        // Initialize animations after rendering
        initGlobalReveals();
    }

    // ── 2. Background Image Handler ──
    const bgElements = document.querySelectorAll("[data-background]");
    bgElements.forEach((el) => {
        const bg = el.getAttribute("data-background");
        if (bg) {
            el.style.backgroundImage = `url(${bg})`;
        }
    });

    // ── 3. Animations Handler ──
    function initAnimations() {
        // Redundant - now handled globally by index.js
    }

    // ── 4. Manual Tab Switching ──
    const tabButtons = document.querySelectorAll('.nav-link[data-bs-toggle="tab"]');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 1. Manage Active State on Buttons
            const parentNav = btn.closest('.nav-tabs');
            parentNav.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            btn.classList.add('active');

            // 2. Manage Active State on Panes
            const targetId = btn.getAttribute('data-bs-target');
            if (targetId) {
                const targetPane = document.querySelector(targetId);
                if (targetPane) {
                    const parent = targetPane.parentElement;
                    const panes = parent.querySelectorAll('.tab-pane');
                    
                    panes.forEach(pane => {
                        pane.classList.remove('active', 'show');
                    });
                    
                    targetPane.classList.add('active', 'show');
                    
                    // 3. Re-trigger animations for items inside the newly visible tab
                    const tabAnims = targetPane.querySelectorAll(".tp_fade_anim");
                    tabAnims.forEach((item) => {
                        const tp_delay = parseFloat(item.getAttribute("data-delay")) || 0.1;
                        gsap.fromTo(item, 
                            { opacity: 0, y: 30 },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.8,
                                delay: tp_delay,
                                ease: "power2.out",
                                clearProps: "transform,opacity"
                            }
                        );
                    });

                    // 4. Refresh ScrollTrigger
                    setTimeout(() => {
                        ScrollTrigger.refresh();
                    }, 50);
                }
            }
        });
    });

    // Entry Point: Render Gallery
    renderGallery();
}

