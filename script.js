// ==================== SMOOTH SCROLL & NAVIGATION ==================== 
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Smooth scroll
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active state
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
            const sectionHeight = section.clientHeight;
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

    document.querySelectorAll('.exp-card, .skill-card, .edu-card, .project-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ==================== PARALLAX EFFECT ==================== 
function initParallax() {
    const homeContainer = document.querySelector('.home-container');
    
    if (homeContainer) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            if (scrollPosition < window.innerHeight * 1.5) {
                homeContainer.style.transform = `translateY(${scrollPosition * 0.5}px)`;
            }
        });
        
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            homeContainer.style.transform = `perspective(1200px) rotateX(${y}deg) rotateY(${x}deg)`;
        });
    }
}

// ==================== INTERACTIVE CARDS ==================== 
function initCardInteractions() {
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
        button.addEventListener('click', function(e) {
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

// ==================== FLOATING ELEMENTS ==================== 
function initFloatingElements() {
    const skillIcons = document.querySelectorAll('.skill-icon');
    
    skillIcons.forEach((icon, index) => {
        const delay = index * 0.15;
        icon.style.left = Math.random() * 350 + 'px';
        icon.style.top = Math.random() * 250 + 'px';
    });
}

// ==================== CODE SYNTAX HIGHLIGHTING ==================== 
function initCodeSyntax() {
    const codeContent = document.querySelector('.code-content');
    if (codeContent) {
        // Already styled via CSS classes in HTML
    }
}

// ==================== SMOOTH NAVBAR BACKGROUND ==================== 
function initNavbarEffect() {
    const navbar = document.getElementById('floating-navbar');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.style.boxShadow = '0 0 50px rgba(0, 247, 255, 0.4), inset 0 0 30px rgba(0, 247, 255, 0.1)';
            navbar.style.backdropFilter = 'blur(16px)';
        } else {
            navbar.style.boxShadow = '0 0 30px rgba(0, 247, 255, 0.2), inset 0 0 30px rgba(0, 247, 255, 0.05)';
            navbar.style.backdropFilter = 'blur(12px)';
        }
    });
}

// ==================== CURSOR GLOW EFFECT ==================== 
function initCursorGlow() {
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
    cursor.style.boxShadow = '0 0 20px rgba(0, 247, 255, 0.5)';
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
function initStarsBackground() {
    const container = document.getElementById('starsBackground');
    
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'fixed';
        star.style.width = Math.random() * 2 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'rgba(0, 247, 255, ' + Math.random() * 0.5 + ')';
        star.style.borderRadius = '50%';
        star.style.top = Math.random() * 100 + '%';
        star.style.left = Math.random() * 100 + '%';
        star.style.zIndex = '1';
        star.style.boxShadow = '0 0 ' + Math.random() * 10 + 'px rgba(0, 247, 255, 0.5)';
        star.style.animation = `float ${3 + Math.random() * 5}s infinite`;
        star.style.pointerEvents = 'none';
        
        container.appendChild(star);
    }
}

// ==================== PAGE LOAD ANIMATION ==================== 
function initPageLoadAnimation() {
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease-in';
        document.body.style.opacity = '1';
    }, 100);
}

// ==================== TYPEWRITER EFFECT FOR TITLES ==================== 
// function initTypewriterEffect() {
//     const mainTitle = document.querySelector('.main-title');
//
//     if (mainTitle) {
//         const text = mainTitle.textContent;
//         mainTitle.textContent = '';
//         let index = 0;
//
//         const type = () => {
//             if (index < text.length) {
//                 mainTitle.textContent += text.charAt(index);
//                 index++;
//                 setTimeout(type, 30);
//             }
//         };
//
//         // Start after a delay
//         setTimeout(type, 500);
//     }
// }
const name = "Rohit Rai";
const target = document.getElementById("typed-name");

let i = 0;

function typeName() {
    if (i < name.length) {
        target.textContent += name.charAt(i);
        i++;
        setTimeout(typeName, 150);
    }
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

// ==================== SMOOTH PAGE TRANSITIONS ==================== 
document.addEventListener('DOMContentLoaded', () => {
    initPageLoadAnimation();
    initNavigation();
    initScrollHighlight();
    initScrollAnimations();
    initCardInteractions();
    initButtonEffects();
    initFloatingElements();
    initNavbarEffect();
    initCursorGlow();
    initStarsBackground();
    typeName();
    // initTypewriterEffect();
    initSkillCardEffects();
    
    // Reduced parallax effect on scroll
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        const navbar = document.getElementById('floating-navbar');
        
        if (navbar && scrollY > 0 && scrollY < window.innerHeight) {
            navbar.style.transform = `translateX(-50%) translateY(${scrollY * 0.05}px)`;
        } else if (navbar) {
            navbar.style.transform = 'translateX(-50%) translateY(0)';
        }
    });
});