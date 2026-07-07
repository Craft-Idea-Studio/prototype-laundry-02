document.addEventListener('DOMContentLoaded', function () {
    // ============================================================
    // 1. Mobile Menu (shared across all pages)
    // ============================================================
    var menuToggle = document.getElementById('menuToggle');
    var menuClose = document.getElementById('menuClose');
    var menuOverlay = document.getElementById('menuOverlay');
    var mobileMenu = document.getElementById('mobileMenu');

    if (menuToggle && mobileMenu) {
        function openMenu() {
            mobileMenu.classList.remove('translate-x-full');
            menuOverlay.classList.remove('opacity-0', 'pointer-events-none');
            menuToggle.setAttribute('aria-expanded', 'true');
            document.body.classList.add('mobile-menu-open');
        }
        function closeMenu() {
            mobileMenu.classList.add('translate-x-full');
            menuOverlay.classList.add('opacity-0', 'pointer-events-none');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('mobile-menu-open');
        }
        menuToggle.addEventListener('click', openMenu);
        if (menuClose) menuClose.addEventListener('click', closeMenu);
        if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);
        document.querySelectorAll('#mobileMenu a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeMenu();
        });
    }

    // ============================================================
    // 2. Booking Form (book.html)
    // ============================================================
    var nextBtn = document.getElementById('nextBtn');
    var prevBtn = document.getElementById('prevBtn');
    var submitBtn = document.getElementById('submitBtn');
    var bookingForm = document.getElementById('bookingForm');

    if (nextBtn && prevBtn && submitBtn && bookingForm) {
        var currentStep = 1;
        var totalSteps = 4;

        function updateProgress() {
            for (var i = 1; i <= totalSteps; i++) {
                var indicator = document.getElementById('ind-' + i);
                var progressLine = document.getElementById('prog-' + i);
                if (i < currentStep) {
                    indicator.classList.remove('bg-surface-container-high', 'text-on-surface-variant', 'bg-primary');
                    indicator.classList.add('bg-secondary', 'text-on-primary');
                    indicator.innerHTML = '<span class="material-symbols-outlined text-sm">check</span>';
                    if (progressLine) progressLine.style.width = '100%';
                } else if (i === currentStep) {
                    indicator.classList.remove('bg-surface-container-high', 'text-on-surface-variant', 'bg-secondary');
                    indicator.classList.add('bg-primary', 'text-on-primary');
                    indicator.textContent = i;
                    if (progressLine) progressLine.style.width = '0%';
                } else {
                    indicator.classList.remove('bg-primary', 'bg-secondary', 'text-on-primary');
                    indicator.classList.add('bg-surface-container-high', 'text-on-surface-variant');
                    indicator.textContent = i;
                    if (progressLine) progressLine.style.width = '0%';
                }
            }
        }

        function showStep(step) {
            document.querySelectorAll('.step-transition').forEach(function (el) {
                el.classList.add('step-hidden');
                el.classList.remove('step-active');
            });
            var stepEl = document.getElementById('step-' + step);
            stepEl.classList.remove('step-hidden');
            stepEl.classList.add('step-active');

            if (step === 1) {
                prevBtn.classList.add('invisible');
            } else {
                prevBtn.classList.remove('invisible');
            }

            if (step === totalSteps) {
                nextBtn.classList.add('hidden');
                submitBtn.classList.remove('hidden');
            } else {
                nextBtn.classList.remove('hidden');
                submitBtn.classList.add('hidden');
            }

            updateProgress();
            var scrollTarget = document.querySelector('.bg-white.rounded-xl');
            if (scrollTarget) {
                window.scrollTo({ top: scrollTarget.offsetTop - 100, behavior: 'smooth' });
            }
        }

        nextBtn.addEventListener('click', function () {
            if (currentStep < totalSteps) {
                currentStep++;
                showStep(currentStep);
            }
        });

        prevBtn.addEventListener('click', function () {
            if (currentStep > 1) {
                currentStep--;
                showStep(currentStep);
            }
        });

        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Order successfully submitted! You will receive a confirmation SMS shortly.');
        });
    }

    // ============================================================
    // 3. Contact Form interactions (contact.html)
    // ============================================================
    var contactForm = document.getElementById('contactForm') || document.querySelector('textarea[name="message"]')?.closest('form');
    if (contactForm && !bookingForm) {
        // Label focus color
        var inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(function (input) {
            input.addEventListener('focus', function () {
                var label = input.parentElement.querySelector('label');
                if (label) label.style.color = '#006495';
            });
            input.addEventListener('blur', function () {
                var label = input.parentElement.querySelector('label');
                if (label) label.style.color = '';
            });
        });

        // Form submission mock
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = e.target.querySelector('button');
            var originalContent = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin">sync</span> Sending...';
            btn.disabled = true;
            setTimeout(function () {
                btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Message Sent!';
                btn.classList.replace('bg-primary', 'bg-green-600');
                contactForm.reset();
            }, 1500);
        });
    }

    // ============================================================
    // 4. Accordion (faq.html)
    // ============================================================
    var accordionButtons = document.querySelectorAll('.accordion-item button');
    accordionButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = btn.parentElement;
            var isActive = item.classList.contains('active');
            var section = item.parentElement;
            section.querySelectorAll('.accordion-item').forEach(function (i) {
                i.classList.remove('active');
            });
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ============================================================
    // 5. Sidebar active state (faq.html)
    // ============================================================
    var asideNav = document.querySelector('aside nav');
    if (asideNav) {
        var sections = document.querySelectorAll('section[id]');
        var navLinks = asideNav.querySelectorAll('a');
        window.addEventListener('scroll', function () {
            var current = '';
            sections.forEach(function (section) {
                var sectionTop = section.offsetTop;
                if (window.pageYOffset >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });
            navLinks.forEach(function (link) {
                link.classList.remove('bg-secondary-container', 'text-on-secondary-container', 'font-bold');
                link.classList.add('hover:bg-surface-container', 'text-on-surface-variant');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('bg-secondary-container', 'text-on-secondary-container', 'font-bold');
                    link.classList.remove('hover:bg-surface-container', 'text-on-surface-variant');
                }
            });
        });
    }

    // ============================================================
    // 6. Micro-interactions: button scale (about.html, pricing.html, etc.)
    // ============================================================
    document.querySelectorAll('button').forEach(function (button) {
        button.addEventListener('mousedown', function () {
            button.classList.add('scale-95');
        });
        button.addEventListener('mouseup', function () {
            button.classList.remove('scale-95');
        });
        button.addEventListener('mouseleave', function () {
            button.classList.remove('scale-95');
        });
    });

    // ============================================================
    // 7. Intersection Observer for scroll animations
    // ============================================================
    var observerOptions = { threshold: 0.1 };
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-8', 'translate-y-10');
            }
        });
    }, observerOptions);

    // Animate service cards (our service.html)
    document.querySelectorAll('.service-card-shadow').forEach(function (card) {
        card.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700', 'ease-out');
        observer.observe(card);
    });

    // Animate bento-cards (pickup.html)
    document.querySelectorAll('.bento-card').forEach(function (card) {
        card.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700');
        observer.observe(card);
    });

    // Animate about page grid children (about.html)
    document.querySelectorAll('.grid > div').forEach(function (el) {
        if (el.closest('.max-w-7xl') && !el.closest('.bento-grid')) {
            el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
            observer.observe(el);
        }
    });

    // ============================================================
    // 8. Fade-in-up observer (prototype.html)
    // ============================================================
    var fadeObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up').forEach(function (el) {
        fadeObserver.observe(el);
    });

    // ============================================================
    // 9. Card hover effects (customer.html)
    // ============================================================
    document.querySelectorAll('.glass-card, .bg-surface-container-high').forEach(function (card) {
        card.addEventListener('mouseenter', function () {
            card.style.transform = 'translateY(-4px)';
            card.style.transition = 'transform 0.3s ease';
        });
        card.addEventListener('mouseleave', function () {
            card.style.transform = 'translateY(0)';
        });
    });
});
