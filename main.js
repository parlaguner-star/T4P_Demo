/**
 * Tech4Peace - Main JavaScript
 * Award-Winning Site Interactions with Unique Micro-Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==================== 
    // PRELOADER
    // ====================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 1500);
        });

        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 3000);
    }

    // ==================== 
    // CUSTOM CURSOR
    // ====================
    const createCustomCursor = () => {
        // Only on desktop
        if (window.innerWidth < 1024) return;

        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);

        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        document.body.appendChild(trail);

        let mouseX = 0, mouseY = 0;
        let trailX = 0, trailY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        // Trail follows with delay
        const animateTrail = () => {
            trailX += (mouseX - trailX) * 0.15;
            trailY += (mouseY - trailY) * 0.15;
            trail.style.left = trailX + 'px';
            trail.style.top = trailY + 'px';
            requestAnimationFrame(animateTrail);
        };
        animateTrail();

        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .card, .bento-item, .team-card, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });

        // Click effect
        document.addEventListener('mousedown', () => cursor.classList.add('click'));
        document.addEventListener('mouseup', () => cursor.classList.remove('click'));
    };
    createCustomCursor();

    // ==================== 
    // MAGNETIC BUTTON EFFECT
    // ====================
    const initMagneticButtons = () => {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

        buttons.forEach(btn => {
            btn.classList.add('magnetic-btn');

            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    };
    initMagneticButtons();

    // ==================== 
    // PARALLAX EFFECT
    // ====================
    const initParallax = () => {
        const parallaxElements = document.querySelectorAll('.hero-visual, .glow-orb, .morphing-blob');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = el.dataset.parallaxSpeed || 0.3;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    };
    initParallax();

    // ==================== 
    // TEXT SCRAMBLE EFFECT
    // ====================
    class TextScramble {
        constructor(el) {
            this.el = el;
            this.chars = '!<>-_\\/[]{}—=+*^?#________';
            this.update = this.update.bind(this);
        }

        setText(newText) {
            const oldText = this.el.innerText;
            const length = Math.max(oldText.length, newText.length);
            const promise = new Promise(resolve => this.resolve = resolve);
            this.queue = [];

            for (let i = 0; i < length; i++) {
                const from = oldText[i] || '';
                const to = newText[i] || '';
                const start = Math.floor(Math.random() * 40);
                const end = start + Math.floor(Math.random() * 40);
                this.queue.push({ from, to, start, end });
            }

            cancelAnimationFrame(this.frameRequest);
            this.frame = 0;
            this.update();
            return promise;
        }

        update() {
            let output = '';
            let complete = 0;

            for (let i = 0, n = this.queue.length; i < n; i++) {
                let { from, to, start, end, char } = this.queue[i];

                if (this.frame >= end) {
                    complete++;
                    output += to;
                } else if (this.frame >= start) {
                    if (!char || Math.random() < 0.28) {
                        char = this.chars[Math.floor(Math.random() * this.chars.length)];
                        this.queue[i].char = char;
                    }
                    output += `<span style="color: var(--gilded-amber)">${char}</span>`;
                } else {
                    output += from;
                }
            }

            this.el.innerHTML = output;

            if (complete === this.queue.length) {
                this.resolve();
            } else {
                this.frameRequest = requestAnimationFrame(this.update);
                this.frame++;
            }
        }
    }

    // Apply to section tags on hover
    const sectionTags = document.querySelectorAll('.section-tag, .pillar-tag, .edi-tag');
    sectionTags.forEach(tag => {
        const originalText = tag.textContent;
        const scrambler = new TextScramble(tag);

        tag.addEventListener('mouseenter', () => {
            scrambler.setText(originalText);
        });
    });

    // ==================== 
    // COUNTER ANIMATION
    // ====================
    const animateCounter = (el, target, duration = 2000) => {
        const start = 0;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);

            el.textContent = current.toLocaleString() + (el.dataset.suffix || '');

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    };

    // Observe stat numbers for counter animation
    const statNumbers = document.querySelectorAll('.stat-number, .impact-stat .number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const text = entry.target.textContent.replace(/[^0-9]/g, '');
                const target = parseInt(text) || 0;
                const suffix = entry.target.textContent.replace(/[0-9,]/g, '');
                entry.target.dataset.suffix = suffix;
                entry.target.dataset.animated = 'true';

                if (target > 0) {
                    animateCounter(entry.target, target);
                }
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ==================== 
    // 3D TILT EFFECT
    // ====================
    const initTiltEffect = () => {
        const cards = document.querySelectorAll('.bento-item, .photo-card, .premium-glass-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    };
    initTiltEffect();

    // ==================== 
    // SMOOTH SCROLL REVEAL
    // ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll(
        '.card, .premium-glass-card, .team-card, .bento-item, .about-text, .about-image, .social-text, .social-image, .stat-item, .pillar-card, .image-reveal'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // ==================== 
    // STAGGER CONTAINER REVEAL
    // ====================
    const staggerContainers = document.querySelectorAll('.team-grid, .stats, .bento-grid');
    staggerContainers.forEach(container => {
        container.classList.add('stagger-container');
    });

    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                staggerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    staggerContainers.forEach(container => staggerObserver.observe(container));

    // ==================== 
    // HEADER SCROLL EFFECT
    // ====================
    const header = document.getElementById('main-header');
    let lastScroll = 0;

    if (header) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                header.style.padding = '0.5rem 0';
                header.style.background = 'rgba(67, 25, 67, 0.98)';
                header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.padding = '1rem 0';
                header.style.background = 'rgba(67, 25, 67, 0.85)';
                header.style.boxShadow = 'none';
            }

            // Hide/show header on scroll
            if (currentScroll > lastScroll && currentScroll > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        });

        header.style.transition = 'transform 0.3s ease, padding 0.3s ease, background 0.3s ease, box-shadow 0.3s ease';
    }

    // ==================== 
    // MOBILE MENU
    // ====================
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');

            // Animate bars to X
            const bars = mobileMenu.querySelectorAll('.bar');
            if (mobileMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // ==================== 
    // RIPPLE EFFECT
    // ====================
    const createRipple = (e) => {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    };

    // Add ripple animation keyframes
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styleSheet);

    // Apply ripple to buttons
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', createRipple);
    });

    // ==================== 
    // COOKIE CONSENT BANNER
    // ====================
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookies = document.getElementById('accept-cookies');

    if (cookieBanner) {
        if (!localStorage.getItem('cookiesAccepted')) {
            setTimeout(() => {
                cookieBanner.classList.add('show');
            }, 2000);
        }

        if (acceptCookies) {
            acceptCookies.addEventListener('click', () => {
                localStorage.setItem('cookiesAccepted', 'true');
                cookieBanner.classList.remove('show');
            });
        }
    }

    // ==================== 
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== 
    // FORM VALIDATION (Contact Form)
    // ====================
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');

        // Add floating label effect
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--deep-nebula)';
                    input.style.animation = 'shake 0.5s ease';
                    setTimeout(() => input.style.animation = '', 500);
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                const btn = contactForm.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                btn.textContent = 'Message Sent! ✓';
                btn.disabled = true;
                btn.style.background = 'var(--gilded-amber)';
                btn.style.color = 'var(--imperial-purple)';
                btn.style.transform = 'scale(1.05)';

                setTimeout(() => {
                    contactForm.reset();
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.style.transform = '';
                }, 3000);
            }
        });
    }

    // Add shake animation
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(shakeStyle);

    // ==================== 
    // MORPHING BLOB BACKGROUND
    // ====================
    const addMorphingBlob = () => {
        const hero = document.getElementById('hero');
        if (hero) {
            const blob = document.createElement('div');
            blob.className = 'morphing-blob';
            blob.style.cssText = 'top: 20%; right: -10%; z-index: 0;';
            hero.appendChild(blob);

            const blob2 = document.createElement('div');
            blob2.className = 'morphing-blob';
            blob2.style.cssText = 'bottom: -20%; left: -15%; z-index: 0; animation-delay: -7s;';
            hero.appendChild(blob2);
        }
    };
    addMorphingBlob();

    // ==================== 
    // IMAGE REVEAL ON SCROLL
    // ====================
    const revealImages = document.querySelectorAll('.rounded-img, .card-bg, .team-img-wrapper');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('image-reveal', 'revealed');
            }
        });
    }, { threshold: 0.3 });

    revealImages.forEach(img => imageObserver.observe(img));

    // ==================== 
    // LAZY LOAD IMAGES
    // ====================
    if ('IntersectionObserver' in window) {
        const imgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imgObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imgObserver.observe(img);
        });
    }

    // ==================== 
    // TYPING EFFECT FOR HERO
    // ====================
    const heroText = document.querySelector('.hero-content h1');
    if (heroText && !heroText.dataset.typed) {
        heroText.dataset.typed = 'true';
        const words = ['Robotic', 'Innovative', 'Creative', 'Peaceful'];
        let wordIndex = 0;
        const gradientSpan = heroText.querySelector('.gradient-text-vibrant');

        if (gradientSpan) {
            const originalWord = gradientSpan.textContent;

            setInterval(() => {
                wordIndex = (wordIndex + 1) % words.length;
                gradientSpan.style.opacity = '0';
                gradientSpan.style.transform = 'translateY(-10px)';

                setTimeout(() => {
                    gradientSpan.textContent = words[wordIndex];
                    gradientSpan.style.opacity = '1';
                    gradientSpan.style.transform = 'translateY(0)';
                }, 300);
            }, 3000);

            gradientSpan.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        }
    }

    // ==================== 
    // SCROLL PROGRESS INDICATOR
    // ====================
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--gilded-amber), var(--deep-nebula));
            z-index: 10000;
            transform-origin: left;
            transform: scaleX(0);
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = scrollTop / docHeight;
            progressBar.style.transform = `scaleX(${scrollPercent})`;
        });
    };
    createScrollProgress();

});

// ==================== 
// CONSOLE BRANDING
// ====================
console.log('%c🤖 Tech4Peace #8153', 'font-size: 24px; font-weight: bold; color: #fdb706;');
console.log('%cEngineering a Peaceful Future', 'font-size: 14px; color: #431943;');
console.log('%cEnhanced with Micro-Interactions ✨', 'font-size: 12px; color: #dd2e24;');
console.log('%chttps://tech4peace.team', 'font-size: 12px; color: #777;');
