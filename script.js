// NDCM WEBSITE
// Homepage Carousel and Contact Form Submissions

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // HOMEPAGE PHOTO CAROUSEL
    // ==========================================

    const carousel = document.querySelector('.carousel');

    if (carousel) {

        const slides = [...carousel.querySelectorAll('.slide')];
        const dots = [...carousel.querySelectorAll('.dot')];
        const prev = carousel.querySelector('.prev');
        const next = carousel.querySelector('.next');

        let current = 0;
        let timer;

        function showSlide(index) {

            if (!slides.length) return;

            current = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {

                const active = i === current;

                slide.classList.toggle('active', active);
                slide.setAttribute('aria-hidden', String(!active));

                slide.querySelectorAll('a').forEach(link => {
                    link.tabIndex = active ? 0 : -1;
                });

            });

            dots.forEach((dot, i) => {

                const active = i === current;

                dot.classList.toggle('active', active);
                dot.setAttribute('aria-current', String(active));

            });

        }

        function stopCarousel() {
            clearInterval(timer);
        }

        function startCarousel() {

            stopCarousel();

            if (
                slides.length > 1 &&
                !window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches
            ) {

                timer = setInterval(() => {
                    showSlide(current + 1);
                }, 6500);

            }

        }

        if (prev) {
            prev.addEventListener('click', () => {
                showSlide(current - 1);
                startCarousel();
            });
        }

        if (next) {
            next.addEventListener('click', () => {
                showSlide(current + 1);
                startCarousel();
            });
        }

        dots.forEach((dot, index) => {

            dot.addEventListener('click', () => {
                showSlide(index);
                startCarousel();
            });

        });

        carousel.addEventListener('mouseenter', stopCarousel);
        carousel.addEventListener('mouseleave', startCarousel);
        carousel.addEventListener('focusin', stopCarousel);

        carousel.addEventListener('focusout', event => {

            if (!carousel.contains(event.relatedTarget)) {
                startCarousel();
            }

        });

        showSlide(0);
        startCarousel();

    }


    // ==========================================
    // NDCM CONTACT FORM SUBMISSIONS
    // ==========================================

    const forms = document.querySelectorAll('.ajax-form');

    forms.forEach(form => {

        form.addEventListener('submit', async event => {

            // Keep visitors on the NDCM website
            event.preventDefault();

            const button = form.querySelector(
                'button[type="submit"]'
            );

            const status = form.querySelector('.form-status');

            if (!button || !status) return;

            if (!form.reportValidity()) return;

            button.disabled = true;

            status.className = 'form-status';
            status.textContent = 'Sending your request...';

            try {

                const response = await fetch(form.action, {

                    method: 'POST',

                    body: new FormData(form),

                    headers: {
                        'Accept': 'application/json'
                    }

                });

                const result = await response.json();

                const success =
                    response.ok &&
                    (
                        result.success === true ||
                        result.success === 'true'
                    );

                if (success) {

                    form.reset();

                    status.classList.add('success');

                    status.textContent =
                        'Thank you! Your request has been submitted to New Directions Church Ministries.';

                } else {

                    status.classList.add('error');

                    status.textContent =
                        result.message ||
                        'Your request could not be submitted. Please try again.';

                }

            } catch (error) {

                console.error('NDCM Form Error:', error);

                status.classList.add('error');

                status.textContent =
                    'Unable to submit your request. Please check your connection and try again.';

            } finally {

                button.disabled = false;

            }

        });

    });

});
