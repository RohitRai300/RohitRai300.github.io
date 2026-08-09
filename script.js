// ==================== DEVICE CAPABILITY CHECK ====================
// Mousemove-driven tilt/glow effects only make sense on devices with a fine
// pointer (mouse/trackpad) that supports hover. They're skipped entirely on
// touch devices to save battery and avoid jank.
function isFinePointerDevice() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

// ==================== SMOOTH SCROLL & NAVIGATION ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });

                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// ==================== SCROLL HIGHLIGHT ====================
function initScrollHighlight() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.dataset.animation || 'fade-in-up 0.8s ease-out both';
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.exp-card, .skill-card, .edu-card, .project-item, .stats-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ==================== INTERACTIVE CARD TILT (desktop only) ====================
function initCardInteractions() {
    if (!isFinePointerDevice()) return;

    const cards = document.querySelectorAll('.exp-card, .skill-card, .edu-card, .project-item');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.cursor = 'pointer';
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
}

// ==================== BUTTON RIPPLE EFFECT ====================
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn, .project-btn, .contact-btn, .badge');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ==================== CODE EDITOR TYPEWRITER ====================
// Reveals the mock code block one physical line at a time instead of all at
// once. Splitting on the raw HTML preserves the existing syntax-highlight
// spans (none of them span multiple lines) so colors stay intact.
function initCodeTypewriter() {
    const pre = document.querySelector('.code-content pre');
    if (!pre) return;

    const lines = pre.innerHTML.split('\n');
    pre.innerHTML = '';

    let i = 0;
    function typeNextLine() {
        if (i >= lines.length) return;

        const lineEl = document.createElement('div');
        lineEl.className = 'code-line';
        lineEl.innerHTML = lines[i] === '' ? '&nbsp;' : lines[i];
        pre.appendChild(lineEl);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => lineEl.classList.add('revealed'));
        });

        i++;
        setTimeout(typeNextLine, 85);
    }

    setTimeout(typeNextLine, 1000);
}

// ==================== NAME TYPEWRITER ====================
function typeName() {
    const name = 'Rohit Rai';
    const target = document.getElementById('typed-name');
    if (!target) return;

    let i = 0;
    function type() {
        if (i < name.length) {
            target.textContent += name.charAt(i);
            i++;
            setTimeout(type, 150);
        }
    }
    type();
}

// ==================== SMOOTH NAVBAR BACKGROUND ====================
function initNavbarEffect() {
    const navbar = document.getElementById('floating-navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.style.boxShadow = '0 8px 30px rgba(1, 4, 9, 0.35), 0 0 30px rgba(56, 214, 224, 0.2)';
        } else {
            navbar.style.boxShadow = '0 8px 30px rgba(1, 4, 9, 0.35), 0 0 20px rgba(56, 214, 224, 0.12)';
        }
    });
}

// ==================== CURSOR GLOW EFFECT (desktop only) ====================
function initCursorGlow() {
    if (!isFinePointerDevice()) return;

    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    cursor.style.position = 'fixed';
    cursor.style.width = '40px';
    cursor.style.height = '40px';
    cursor.style.borderRadius = '50%';
    cursor.style.border = '2px solid var(--accent-cyan)';
    cursor.style.pointerEvents = 'none';
    cursor.style.opacity = '0';
    cursor.style.transition = 'opacity 0.3s ease';
    cursor.style.zIndex = '9999';
    cursor.style.boxShadow = '0 0 20px rgba(56, 214, 224, 0.5)';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = (e.clientX - 20) + 'px';
        cursor.style.top = (e.clientY - 20) + 'px';
        cursor.style.opacity = '0.6';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
}

// ==================== STARS BACKGROUND ANIMATION ====================
// A calm field of twinkling dots, plus slow shooting stars that drift
// across the whole page every few seconds for a gentle "night sky" feel.
function initStarsBackground() {
    const container = document.getElementById('starsBackground');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 2 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'rgba(56, 214, 224, ' + Math.random() * 0.5 + ')';
        star.style.borderRadius = '50%';
        star.style.top = Math.random() * 100 + '%';
        star.style.left = Math.random() * 100 + '%';
        star.style.boxShadow = '0 0 ' + Math.random() * 10 + 'px rgba(56, 214, 224, 0.5)';
        star.style.animation = `float ${3 + Math.random() * 5}s infinite`;
        star.style.pointerEvents = 'none';

        container.appendChild(star);
    }

    initShootingStars(container);
}

function spawnShootingStar(container) {
    const star = document.createElement('div');
    star.className = 'shooting-star fly';

    // Start somewhere along the upper portion of the page and travel down
    // and to the left, at a gentle, slightly randomized angle and speed.
    const startX = Math.random() * 90 + 5; // vw
    const startY = Math.random() * 40; // vh
    const travelX = -(600 + Math.random() * 500); // px
    const travelY = 250 + Math.random() * 350; // px
    const angle = 205 + Math.random() * 20; // deg
    const duration = 2 + Math.random() * 1.6; // seconds — slow, not a streak

    star.style.left = startX + 'vw';
    star.style.top = startY + 'vh';
    star.style.setProperty('--fly-x', travelX + 'px');
    star.style.setProperty('--fly-y', travelY + 'px');
    star.style.setProperty('--fly-angle', angle + 'deg');
    star.style.setProperty('--fly-duration', duration + 's');

    container.appendChild(star);
    star.addEventListener('animationend', () => star.remove());
}

function initShootingStars(container) {
    const schedule = () => {
        const delay = 3500 + Math.random() * 5000; // slow, occasional
        setTimeout(() => {
            spawnShootingStar(container);
            schedule();
        }, delay);
    };
    schedule();
}

// ==================== PAGE LOAD ANIMATION ====================
function initPageLoadAnimation() {
    document.body.style.opacity = '0';

    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease-in';
        document.body.style.opacity = '1';
    }, 100);
}

// ==================== SKILL CARD HOVER EFFECTS ====================
function initSkillCardEffects() {
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const badges = card.querySelectorAll('.badge');
            badges.forEach((badge, index) => {
                setTimeout(() => {
                    badge.style.transform = 'scale(1.1)';
                }, index * 50);
            });
        });

        card.addEventListener('mouseleave', () => {
            const badges = card.querySelectorAll('.badge');
            badges.forEach(badge => {
                badge.style.transform = 'scale(1)';
            });
        });
    });
}

// ==================== DARK / LIGHT THEME TOGGLE ====================
// Two explicit buttons instead of one icon that swaps for the other:
// clicking the sun always chooses light, clicking the moon always chooses
// dark, and whichever matches the active theme is visually highlighted.
function initThemeToggle() {
    const lightBtn = document.getElementById('themeLightBtn');
    const darkBtn = document.getElementById('themeDarkBtn');
    if (!lightBtn || !darkBtn) return;

    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        lightBtn.classList.toggle('active', theme === 'light');
        darkBtn.classList.toggle('active', theme === 'dark');
        lightBtn.setAttribute('aria-pressed', String(theme === 'light'));
        darkBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    };

    lightBtn.addEventListener('click', () => applyTheme('light'));
    darkBtn.addEventListener('click', () => applyTheme('dark'));

    applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
}

// ==================== MOBILE HAMBURGER MENU ====================
function initMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinksContainer = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    if (!hamburgerBtn || !navLinksContainer || !navOverlay) return;

    const closeMenu = () => {
        hamburgerBtn.classList.remove('open');
        navLinksContainer.classList.remove('open');
        navOverlay.classList.remove('visible');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        hamburgerBtn.classList.add('open');
        navLinksContainer.classList.add('open');
        navOverlay.classList.add('visible');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    hamburgerBtn.addEventListener('click', () => {
        const isOpen = navLinksContainer.classList.contains('open');
        isOpen ? closeMenu() : openMenu();
    });

    navOverlay.addEventListener('click', closeMenu);

    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

// ==================== CONTACT FORM SUBMISSION ====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');
    if (!form || !statusEl) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('.form-submit-btn');
        const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
        const originalText = btnText ? btnText.textContent : '';

        submitBtn.disabled = true;
        if (btnText) btnText.textContent = 'Sending...';
        statusEl.textContent = '';
        statusEl.className = 'form-status';

        try {
            const formData = new FormData(form);
            const actionUrl = form.getAttribute('action').replace(
                'https://formsubmit.co/',
                'https://formsubmit.co/ajax/'
            );

            const response = await fetch(actionUrl, {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: formData
            });

            if (response.ok) {
                statusEl.textContent = "Message sent! I'll get back to you soon.";
                statusEl.className = 'form-status success';
                form.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (err) {
            statusEl.textContent = 'Something went wrong. Please email me directly instead.';
            statusEl.className = 'form-status error';
        } finally {
            submitBtn.disabled = false;
            if (btnText) btnText.textContent = originalText;
        }
    });
}

// ==================== BOOTSTRAP ====================
document.addEventListener('DOMContentLoaded', () => {
    initPageLoadAnimation();
    initNavigation();
    initScrollHighlight();
    initScrollAnimations();
    initCardInteractions();
    initButtonEffects();
    initNavbarEffect();
    initCursorGlow();
    initStarsBackground();
    typeName();
    initCodeTypewriter();
    initSkillCardEffects();
    initThemeToggle();
    initMobileMenu();
    initContactForm();
});
