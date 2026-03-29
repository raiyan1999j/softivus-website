import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* ── Contact Page specific logic ── */

export function initContactPage(reducedMotion, smoother) {

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 04. Data Utility Attributes
    // 04. Data Utility Attributes — data-background sets backgroundImage (covers both include-bg and crp-hero-funfact-bg)
    document.querySelectorAll('[data-bg-color]').forEach(el => {
        el.style.backgroundColor = el.getAttribute('data-bg-color');
    });

    document.querySelectorAll('[data-background]').forEach(el => {
        el.style.backgroundImage = `url(${el.getAttribute('data-background')})`;
    });



    // 61. tp-gsap-bg — section background scale/radius animation on scroll
    const gsapBgEl = document.querySelector('.tp-gsap-bg');
    if (gsapBgEl && !reducedMotion) {
        gsap.set('.tp-gsap-bg', { scaleX: 1 });
        gsap.matchMedia().add('(min-width: 1400px)', () => {
            gsap.to('.tp-gsap-bg', {
                scrollTrigger: {
                    trigger: '.tp-gsap-bg',
                    scrub: 0.2,
                    start: 'top 90%',
                    end:   'bottom 100%',
                },
                scaleX:          0.85,
                borderRadius:    '60px',
                transformOrigin: 'center center',
                ease:            'none',
            });
        });
    }

    // 74. contact-category button toggle
    document.querySelectorAll('.tp-contact-category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
        });
    });

    // Contact form AJAX submission (from agntix ajax-form.js)
    const contactForm    = document.getElementById('contact-form');
    const formMessages   = document.querySelector('.ajax-response');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const action   = contactForm.getAttribute('action');

            fetch(action, {
                method: 'POST',
                body:   formData,
            })
            .then(res => res.text())
            .then(response => {
                if (formMessages) {
                    formMessages.classList.remove('error');
                    formMessages.classList.add('success');
                    formMessages.textContent = response;
                }
                // Clear the form
                contactForm.querySelectorAll('input, textarea').forEach(field => {
                    field.value = '';
                });
            })
            .catch(err => {
                if (formMessages) {
                    formMessages.classList.remove('success');
                    formMessages.classList.add('error');
                    formMessages.textContent = err.message || 'Oops! An error occurred and your message could not be sent.';
                }
            });
        });
    }
}
