import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Swiper from 'swiper';
import { Autoplay, FreeMode } from 'swiper/modules';

/* ── Services Page specific logic ── */

export function initServicesPage(reducedMotion, smoother) {
    if (reducedMotion) return;

    // Register ScrollTrigger for this module
    gsap.registerPlugin(ScrollTrigger);

    // 09. Counter Animations (GSAP)
    const pureCounters = gsap.utils.toArray(".purecounter");

    // 04. Data Utility Attributes (from agntix)
    const dataBgColors = document.querySelectorAll('[data-bg-color]');
    dataBgColors.forEach(el => {
        el.style.backgroundColor = el.getAttribute('data-bg-color');
    });

    const dataBackgrounds = document.querySelectorAll('[data-background]');
    dataBackgrounds.forEach(el => {
        el.style.backgroundImage = `url(${el.getAttribute('data-background')})`;
    });

    if (pureCounters.length > 0) {
        pureCounters.forEach(el => {
            const end = parseFloat(el.getAttribute("data-purecounter-end")) || 0;
            const duration = parseFloat(el.getAttribute("data-purecounter-duration")) || 1.5;
            const delay = parseFloat(el.getAttribute("data-purecounter-delay")) || 0;

            ScrollTrigger.create({
                trigger: el,
                start: "top 95%",
                once: true,
                onEnter: () => {
                    const counter = { val: 0 };
                    gsap.to(counter, {
                        val: end,
                        duration: duration,
                        delay: delay,
                        ease: "power2.out",
                        onUpdate: () => {
                            el.textContent = Math.round(counter.val);
                        }
                    });
                }
            });
        });
    }

    // 17. Scroll Smoother Effect
    // (Note: ScrollSmoother.create is called globally in index.js, 
    // we just use the 'smoother' instance passed to this function if needed)
    if (smoother && !reducedMotion) {
        // Example: Add page-specific effects here if required
        // smoother.effects(".your-selector", { speed: 0.5 });
    }

    // 1. Unified Fade Animations (tp_fade_anim)
    const fadeEls = gsap.utils.toArray(".tp_fade_anim");
    if (fadeEls.length > 0) {
        fadeEls.forEach((item) => {
            const offset = parseFloat(item.getAttribute("data-fade-offset")) || 40,
                duration = parseFloat(item.getAttribute("data-duration")) || 0.75,
                direction = item.getAttribute("data-fade-from") || "bottom",
                onScroll = item.getAttribute("data-on-scroll") !== "0",
                delay = parseFloat(item.getAttribute("data-delay")) || 0.15,
                ease = item.getAttribute("data-ease") || "power2.out";

            const animVars = {
                opacity: 0,
                ease: ease,
                duration: duration,
                delay: delay,
                x: (direction === "left" ? -offset : (direction === "right" ? offset : 0)),
                y: (direction === "top" ? -offset : (direction === "bottom" ? offset : 0)),
            };

            if (onScroll) {
                animVars.scrollTrigger = {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                };
            }
            gsap.from(item, animVars);
        });
    }

    // 2. Line-by-Line Scoped Text Animation (tp_text_anim)
    const textAnimEls = gsap.utils.toArray(".tp_text_anim p");
    if (textAnimEls.length > 0) {
        textAnimEls.forEach(el => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            });

            // Handle SplitText if available locally or globally
            const splitPlugin = window.SplitText || null;
            if (splitPlugin) {
                const split = new splitPlugin(el, { type: "lines" });
                gsap.set(el, { perspective: 400 });

                tl.from(split.lines, {
                    duration: 1,
                    delay: 0.2,
                    opacity: 0,
                    rotationX: -80,
                    force3D: true,
                    transformOrigin: "top center -50",
                    stagger: 0.1,
                    onComplete: () => split.revert() // Cleanup to restore original DOM for SEO/Accessibility
                });
            } else {
                // Smooth fallback for environments without SplitText
                tl.from(el, {
                    opacity: 0,
                    y: 20,
                    duration: 1,
                    ease: "power2.out"
                });
            }
        });
    }

    // 19 .service panel animation //
    const sv = gsap.matchMedia();
    sv.add("(min-width: 1199px)", () => {
        const projectpanels = document.querySelectorAll('.tp-service-panel');
        if (projectpanels.length === 0) return;

        const tl = gsap.timeline();
        const baseOffset = 150;
        const offsetIncrement = 120;

        projectpanels.forEach((section, index) => {
            const topOffset = baseOffset + (index * offsetIncrement);
            tl.to(section, {
                scrollTrigger: {
                    trigger: section,
                    pin: section,
                    scrub: 1,
                    start: `top ${topOffset}px`,
                    end: "bottom 120%",
                    endTrigger: '.tp-service-pin',
                    pinSpacing: false,
                    markers: false,
                },
            });
        });
    });

    // 20. panel pin section //
    const pr = gsap.matchMedia();
    pr.add("(min-width: 1199px)", () => {
        const tl = gsap.timeline();
        const panels = document.querySelectorAll('.tp-panel-pin');
        if (panels.length === 0) return;

        panels.forEach((section) => {
            // default values
            const defaultStart = "top 10%";
            const defaultEnd = "bottom 99%";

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
                }
            });
        });
    });



    // 2. Text Invert Animation Implementation
    const invertEls = gsap.utils.toArray(".tp_text_invert");
    const splitInvert = window.SplitText || null;

    invertEls.forEach((el) => {
        if (splitInvert && el.textContent.length > 30) {
            // For long multi-line text, apply SplitText
            const split = new splitInvert(el, { type: "lines" });
            split.lines.forEach((line) => {
                // Ensure the child inherits the gradient mask
                el.style.background = 'none';
                el.style.webkitTextFillColor = 'inherit';

                line.classList.add('tp_text_invert_active');

                gsap.fromTo(line,
                    { backgroundPositionX: "100%" },
                    {
                        backgroundPositionX: "0%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: line,
                            scrub: 1,
                            start: 'top 85%',
                            end: "bottom center"
                        }
                    }
                );
            });
        } else {
            // For single lines like headings, just animate the element itself
            gsap.fromTo(el,
                { backgroundPositionX: "100%" },
                {
                    backgroundPositionX: "0%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: el,
                        scrub: 1,
                        start: 'top 85%',
                        end: "bottom center"
                    }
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
            const [x, xEnd] = (index % 2) ? [(sectionWidth - scrollWidth), 0] : [0, sectionWidth - scrollWidth];

            gsap.fromTo(w, { x: x }, {
                x: xEnd,
                scrollTrigger: {
                    trigger: section,
                    scrub: 0.1,
                }
            });
        });
    }

    // 24. video-hover (Zooming Effect)
    const vd = gsap.matchMedia();
    vd.add("(min-width: 1199px)", () => {
        const videoArea = document.querySelector('.tp-video-area');
        if (videoArea) {
            gsap.timeline({
                scrollTrigger: {
                    trigger: videoArea,
                    scrub: 1,
                    pin: true,
                    start: "top 40px",
                    end: "+=100%"
                }
            })
                .to(".tp-video-thumb-wrap", {
                    scale: 3.2,
                    ease: "none"
                });
        }
    });

    // 33. Brand/Text Moving Hover Transitions
    const brandMovingTops = gsap.utils.toArray('.tp-brand-wrapper');
    brandMovingTops.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            brandMovingTops.forEach(other => other.classList.remove('active'));
            el.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            brandMovingTops.forEach(other => {
                if (other !== el) other.classList.add('active');
            });
        });
    });

    // ── 36. IT Brand Marquee Slider Initialization ──
    const brandSliders = document.querySelectorAll('.tp-brand-active');
    if (brandSliders.length > 0) {
        brandSliders.forEach(slider => {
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
                    reverseDirection: false // Swiper's RTL mode will already handle the flow inversion
                },
            });
        });
    }

    // ── 37. FAQ Accordion Logic (Replacement for Bootstrap Collapse) ──
    const itAccordions = document.querySelectorAll('.it-faq-accordion');
    if (itAccordions.length > 0) {
        itAccordions.forEach(accordion => {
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
                        gsap.set(collapse, { height: "auto", opacity: 1 });
                    } else {
                        gsap.set(collapse, { height: 0, opacity: 0, overflow: "hidden" });
                    }
                }

                if (button) {
                    button.addEventListener('click', (e) => {
                        e.preventDefault();

                        const isOpening = !item.classList.contains('faq-active');

                        // If it's part of a group (data-bs-parent), close others in that group
                        if (isOpening && parentId) {
                            const siblings = accordion.querySelectorAll('.accordion-items.faq-active');
                            siblings.forEach(sib => {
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
                                            ease: "power2.inOut",
                                            onComplete: () => {
                                                sibCollapse.classList.remove('show');
                                            }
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
                            gsap.fromTo(collapse,
                                { height: 0, opacity: 0 },
                                { height: "auto", opacity: 1, duration: 0.4, ease: "power2.inOut" }
                            );
                        } else {
                            item.classList.remove('faq-active');
                            button.classList.add('collapsed');
                            button.setAttribute('aria-expanded', 'false');
                            gsap.to(collapse, {
                                height: 0,
                                opacity: 0,
                                duration: 0.4,
                                ease: "power2.inOut",
                                onComplete: () => {
                                    collapse.classList.remove('show');
                                }
                            });
                        }
                    });
                }
            });
        });
    }
}