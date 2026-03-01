/* =====================================================
   WEBOL - Landing Page JavaScript
   Animations, Interactions, and Dynamic Features
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // =====================================================
    // PARTICLE SYSTEM
    // =====================================================
    function createParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        const particleCount = window.innerWidth < 768 ? 20 : 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = (Math.random() * 20) + 's';
            particle.style.animationDuration = (15 + Math.random() * 15) + 's';
            container.appendChild(particle);
        }
    }

    createParticles();

    // =====================================================
    // NAVBAR SCROLL EFFECT
    // =====================================================
    const navbar = document.getElementById('navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Initial check

    // =====================================================
    // MOBILE MENU
    // =====================================================
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileToggle && mobileNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });

        // Close on link click
        mobileNav.querySelectorAll('.nav-link, .btn').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // =====================================================
    // SMOOTH SCROLL
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =====================================================
    // SCROLL REVEAL (Intersection Observer)
    // =====================================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // =====================================================
    // ANIMATED COUNTERS
    // =====================================================
    function animateCounter(element, target, duration = 2000) {
        const suffix = element.dataset.suffix || '';
        const isDecimal = target % 1 !== 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out quad
            const eased = 1 - (1 - progress) * (1 - progress);

            const current = eased * target;

            if (isDecimal) {
                element.textContent = current.toFixed(1) + suffix;
            } else {
                element.textContent = Math.round(current).toLocaleString() + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Observe counter elements
    const counterElements = document.querySelectorAll('[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseFloat(entry.target.dataset.target);
                animateCounter(entry.target, target, 2200);
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counterElements.forEach(el => counterObserver.observe(el));

    // =====================================================
    // FLIP CARDS (Mobile tap support)
    // =====================================================
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        document.querySelectorAll('[data-flip]').forEach(card => {
            card.addEventListener('click', function () {
                // Close other cards first
                document.querySelectorAll('[data-flip].flipped').forEach(c => {
                    if (c !== this) c.classList.remove('flipped');
                });
                this.classList.toggle('flipped');
            });
        });
    }

    // Update on resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const nowMobile = window.innerWidth < 768;
            if (nowMobile && !isMobile) {
                // Switched to mobile, add tap handlers
                document.querySelectorAll('[data-flip]').forEach(card => {
                    card.addEventListener('click', function () {
                        document.querySelectorAll('[data-flip].flipped').forEach(c => {
                            if (c !== this) c.classList.remove('flipped');
                        });
                        this.classList.toggle('flipped');
                    });
                });
            }
        }, 250);
    });

    // =====================================================
    // ACTIVE NAV LINK ON SCROLL
    // =====================================================
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-links .nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                        link.style.color = 'var(--text-primary)';
                    } else {
                        link.style.color = '';
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', debounce(updateActiveNav, 50), { passive: true });

    // =====================================================
    // PARALLAX ON HERO ELEMENTS (Desktop only)
    // =====================================================
    if (window.innerWidth > 1024) {
        const heroVisual = document.querySelector('.hero-visual-img');
        const heroGradient = document.querySelector('.hero-gradient');

        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                if (heroVisual) {
                    heroVisual.style.transform = `translateY(${scrolled * 0.15}px)`;
                }
                if (heroGradient) {
                    heroGradient.style.transform = `translateX(-50%) translateY(${scrolled * 0.1}px)`;
                }
            }
        }, { passive: true });
    }

    // =====================================================
    // UTILITY: DEBOUNCE
    // =====================================================
    function debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // =====================================================
    // PRELOADER / INITIAL ANIMATIONS
    // =====================================================
    // Ensure hero animations play after page load
    document.body.classList.add('loaded');

    // =====================================================
    // KEYBOARD ACCESSIBILITY
    // =====================================================
    document.querySelectorAll('[data-flip]').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('flipped');
            }
        });
    });

    // =====================================================
    // CONTACT FORM VALIDATION & SUBMISSION
    // =====================================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const phoneInput = document.getElementById('contactPhone');
        const submitBtn = document.getElementById('formSubmitBtn');

        // Real-time validation on blur
        function validateField(input, validationFn) {
            input.addEventListener('blur', () => {
                const group = input.closest('.form-group');
                if (input.value.trim() === '') {
                    group.classList.remove('success', 'error');
                    return;
                }
                if (validationFn(input.value.trim())) {
                    group.classList.remove('error');
                    group.classList.add('success');
                } else {
                    group.classList.remove('success');
                    group.classList.add('error');
                }
            });

            // Remove error on typing
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                group.classList.remove('error');
            });
        }

        const isValidName = (val) => val.length >= 2;
        const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        const isValidPhone = (val) => /[\d\s\-\+\(\)]{7,}/.test(val);

        validateField(nameInput, isValidName);
        validateField(emailInput, isValidEmail);
        validateField(phoneInput, isValidPhone);

        // Form submission
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate all fields
            let isValid = true;

            if (!isValidName(nameInput.value.trim())) {
                nameInput.closest('.form-group').classList.add('error');
                isValid = false;
            }
            if (!isValidEmail(emailInput.value.trim())) {
                emailInput.closest('.form-group').classList.add('error');
                isValid = false;
            }
            if (!isValidPhone(phoneInput.value.trim())) {
                phoneInput.closest('.form-group').classList.add('error');
                isValid = false;
            }

            if (!isValid) {
                // Shake the form subtly
                contactForm.style.animation = 'none';
                contactForm.offsetHeight; // Trigger reflow
                contactForm.style.animation = 'shake 0.5s ease';
                setTimeout(() => { contactForm.style.animation = ''; }, 500);
                return;
            }

            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.querySelector('.btn-text').style.display = 'none';
            submitBtn.querySelector('.btn-loading').style.display = 'inline-flex';
            submitBtn.querySelector('.btn-icon').style.display = 'none';

            // Collect form data
            const formData = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                phone: phoneInput.value.trim(),
                timestamp: new Date().toISOString(),
                page_url: window.location.href,
                page_title: document.title,
                source: 'webol-landing'
            };

            // Webhook URL from user
            const WEBHOOK_URL = 'https://clarossebas.app.n8n.cloud/webhook/7dc47ae6-a93f-4667-a289-a5a842f3714c';

            try {
                // Send data to webhook as JSON
                const response = await fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                // Store lead locally (for backup / offline)
                const leads = JSON.parse(localStorage.getItem('webol_leads') || '[]');
                leads.push(formData);
                localStorage.setItem('webol_leads', JSON.stringify(leads));

                // Log the lead data
                console.log('%c📩 New Lead Sent to Webhook:', 'color: #14938B; font-weight: bold;', formData);

                // Show success message
                contactForm.style.display = 'none';
                formSuccess.style.display = 'block';

            } catch (error) {
                console.error('Form submission error:', error);
                // Reset button state on error
                submitBtn.classList.remove('loading');
                submitBtn.querySelector('.btn-text').style.display = 'inline-flex';
                submitBtn.querySelector('.btn-loading').style.display = 'none';
                submitBtn.querySelector('.btn-icon').style.display = '';
                alert('Hubo un error al enviar. Por favor intenta de nuevo o contáctanos por WhatsApp.');
            }
        });
    }

    console.log('%c🚀 Webol - Landing Page Loaded', 'color: #14938B; font-size: 14px; font-weight: bold;');
});
