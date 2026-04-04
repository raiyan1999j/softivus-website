import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const industryData = [
    { name: "Retail", icon: "ph-shopping-cart" },
    { name: "E-learning", icon: "ph-graduation-cap" },
    { name: "Travel", icon: "ph-airplane-tilt" },
    { name: "Healthcare", icon: "ph-heartbeat" },
    { name: "Logistics", icon: "ph-truck" },
    { name: "Entertainment", icon: "ph-play-circle" },
    { name: "FinTech", icon: "ph-wallet" },
    { name: "Real Estate", icon: "ph-house" },
    { name: "Telecommunications", icon: "ph-broadcast" },
    { name: "Automotive & Mobility", icon: "ph-car" },
    { name: "Agriculture", icon: "ph-plant" },
    { name: "Aviation", icon: "ph-airplane" },
    { name: "Construction", icon: "ph-wrench" },
    { name: "Finance", icon: "ph-bank" },
    { name: "Martech", icon: "ph-target" },
    { name: "Oil and Gas", icon: "ph-gas-pump" },
    { name: "Supply Chain", icon: "ph-package" },
    { name: "Banking", icon: "ph-credit-card" }
];

export const workData = [
    {
        tag: "Fintech &middot; SaaS Platform",
        stack: ["React", "Node.js", "PostgreSQL"],
        title: "NovaPay Transaction Dashboard",
        description: "Rebuilt a legacy payment processing interface into a real-time analytics platform handling 2M+ daily transactions with sub-200ms response times.",
        metrics: [
            { val: "+340%", label: "Conversion Rate" },
            { val: "$2.4M", label: "Revenue Growth" },
            { val: "99.9%", label: "Reliability" }
        ],
        link: "#contact",
        btnText: "See Full Case Study",
        colorClass: "work-section-card--purple",
        image: "" 
    },
    {
        tag: "Healthcare &middot; Enterprise",
        stack: ["Next.js", "Python", "AWS"],
        title: "HealthSync Patient Platform",
        description: "HIPAA-compliant diagnostics system serving 120+ clinics, reducing diagnosis delays by 40%.",
        metrics: [
            { val: "40%", label: "Faster Diagnosis" },
            { val: "120+", label: "Clinics Live" },
            { val: "2.1M", label: "Patients Served" }
        ],
        link: "#contact",
        btnText: "Explore the Platform",
        colorClass: "work-section-card--orange",
        image: ""
    },
    {
        tag: "E-Commerce &middot; Headless",
        stack: ["Shopify", "React", "GraphQL"],
        title: "Cartly Commerce Engine",
        description: "Headless migration achieving 4x faster loads and 215% mobile conversion lift in 90 days.",
        metrics: [
            { val: "215%", label: "Conversion Lift" },
            { val: "4x", label: "Faster Loads" },
            { val: "$3.2M", label: "Revenue (90d)" }
        ],
        link: "#contact",
        btnText: "View the Results",
        colorClass: "work-section-card--coral",
        image: ""
    },
    {
        tag: "Mobile App &middot; iOS & Android",
        stack: ["React Native", "Firebase", "Swift"],
        title: "ReadFlow Reading Platform",
        description: "Cross-platform book discovery app with personalized recommendations, social reading lists, and offline library sync for 500K+ active readers.",
        metrics: [
            { val: "500K+", label: "Active Users" },
            { val: "4.8", label: "Store Rating" },
            { val: "68%", label: "Retention" }
        ],
        link: "#contact",
        btnText: "Download Study",
        colorClass: "work-section-card--green",
        image: ""
    }
];

export function renderWorkCards() {
    const stackContainer = document.querySelector('.work-section-stack');
    if (!stackContainer) return;

    stackContainer.innerHTML = workData.map((data, index) => `
        <article class="work-section-card ${data.colorClass}" data-index="${index}">
            <div class="work-section-card-inner">
                <div class="work-section-content">
                    <div class="work-section-meta">
                        <div class="work-section-tag">${data.tag}</div>
                        <div class="work-section-stack-tags">
                            ${data.stack.map(tag => `<span>${tag}</span>`).join('')}
                        </div>
                    </div>
                    <h3 class="work-section-title">${data.title}</h3>
                    <p class="work-section-description">${data.description}</p>
                    
                    <div class="work-section-metrics">
                        ${data.metrics.map(metric => `
                            <div class="work-section-metric">
                                <span class="work-section-metric-val">${metric.val}</span>
                                <span class="work-section-metric-label">${metric.label}</span>
                            </div>
                        `).join('')}
                    </div>

                    <a href="${data.link}" class="work-section-btn-alt">
                        <span class="btn-line"></span>
                        ${data.btnText}
                    </a>
                </div>
                <div class="work-section-visual">
                    ${data.image ? `<img src="${data.image}" alt="${data.title}" class="card-js-image">` : ''}
                </div>
            </div>
        </article>
    `).join('');
}

/* ── About Stats Data & Rendering ── */
export const abtStatsData = [
    {
        id: 'abtProjects',
        target: 300,
        suffix: '+',
        desc: 'We have successfully completed a total of 300+ projects',
        videoSrc: 'assets/resources/about/video1.mp4'
    },
    {
        id: 'abtReviews',
        target: 100,
        suffix: 'K',
        desc: "We've gathered dozens of reviews from the clients and + 100K reviews from their users",
        videoSrc: 'assets/resources/about/video2.mp4'
    },
    {
        id: 'abtYears',
        target: 15,
        suffix: '+',
        desc: 'Years of experience',
        videoSrc: 'assets/resources/about/video3.mp4'
    },
    {
        id: 'abtTeam',
        target: 280,
        suffix: '+',
        desc: 'Team members all over the world',
        videoSrc: 'assets/resources/about/video4.mp4'
    }
];

export function initAboutStats() {
    const statsContainer = document.querySelector('.abt-stats-v2');
    if (!statsContainer) return;

    // 1. Render HTML
    statsContainer.innerHTML = abtStatsData.map(stat => `
        <div class="abt-stat-v2">
            <div class="abt-stat-content">
                <div class="abt-stat-val" id="${stat.id}">0${stat.suffix}</div>
                <p class="abt-stat-desc">${stat.desc}</p>
            </div>
            <div class="abt-stat-icon">
                <video src="${stat.videoSrc}" autoplay loop muted playsinline class="abt-stat-video"></video>
            </div>
        </div>
    `).join('');

    // 2. Initialize ScrollTrigger Counters
    ScrollTrigger.create({
        trigger: statsContainer,
        start: "top 85%",
        once: true,
        onEnter: () => {
            abtStatsData.forEach((s, i) => {
                const el = document.getElementById(s.id);
                if (!el) return;

                const counter = { val: 0 };
                gsap.to(counter, {
                    val: s.target,
                    duration: 2,
                    delay: i * 0.1,
                    ease: "power2.out",
                    onUpdate: () => {
                        el.textContent = Math.round(counter.val) + s.suffix;
                    }
                });
            });
        }
    });
}
export function renderIndustries() {
    const indusGrid = document.querySelector('.indus-grid');
    if (!indusGrid) return;

    indusGrid.innerHTML = industryData.map(indus => `
        <article class="indus-card">
          <div class="indus-icon" aria-hidden="true"><i class="ph ${indus.icon}"></i></div>
          <h3 class="indus-nm">${indus.name}</h3>
        </article>
    `).join('');
}
