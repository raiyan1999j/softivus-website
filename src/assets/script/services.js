import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* ── Services Page specific logic ── */

export function initServicesPage(reducedMotion, smoother) {
    if (reducedMotion) return;

    // 09. Counter Animations (GSAP)
    const pureCounters = gsap.utils.toArray(".purecounter");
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
}