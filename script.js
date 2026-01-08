// ========================================
// DELTA MANUFACTURING - CORTE LÁSER
// Interactive JavaScript - Laser Theme
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initParticles();
    initSparks();
    initCounters();
    initForm();
    initSmoothScroll();
    initScrollAnimations();
    initLaserEffects();
});

// ========== Navbar Functionality ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    });
}

// ========== Floating Particles - Laser Theme ==========
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 10;

    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        bottom: -20px;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
        background: ${getLaserColor()};
    `;

    container.appendChild(particle);
}

function getLaserColor() {
    const colors = [
        'rgba(249, 115, 22, 0.8)',  // Orange
        'rgba(239, 68, 68, 0.7)',    // Red
        'rgba(251, 191, 36, 0.8)',   // Yellow/Amber
        'rgba(245, 158, 11, 0.7)',   // Amber
        'rgba(252, 211, 77, 0.6)'    // Light yellow
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ========== Sparks Effect ==========
function initSparks() {
    const sparksContainer = document.getElementById('sparks');
    if (!sparksContainer) return;

    // Create sparks periodically
    setInterval(() => {
        createSpark(sparksContainer);
    }, 150);
}

function createSpark(container) {
    const spark = document.createElement('div');
    spark.className = 'spark';

    const tx = (Math.random() - 0.5) * 200;
    const ty = -(Math.random() * 150 + 50);
    const duration = Math.random() * 1 + 0.5;
    const startX = Math.random() * 100;
    const startY = Math.random() * 100;

    spark.style.cssText = `
        left: ${startX}%;
        top: ${startY}%;
        --tx: ${tx}px;
        --ty: ${ty}px;
        animation-duration: ${duration}s;
    `;

    container.appendChild(spark);

    // Remove spark after animation
    setTimeout(() => {
        spark.remove();
    }, duration * 1000);
}

// ========== Animated Counters ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.dataset.count);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    // Check if target is a decimal
    const isDecimal = target % 1 !== 0;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = isDecimal ? target.toFixed(2) : target;
            clearInterval(timer);
        } else {
            element.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
        }
    }, stepTime);
}

// ========== Form Handling ==========
function initForm() {
    const form = document.getElementById('contactForm');
    const modal = document.getElementById('successModal');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = `
                <span>Enviando...</span>
                <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                </svg>
            `;
            submitBtn.disabled = true;

            setTimeout(() => {
                // Reset form
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Show success modal
                modal.classList.add('active');
            }, 1500);
        });
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Make closeModal available globally
window.closeModal = closeModal;

// Close modal on backdrop click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ========== Smooth Scroll ==========
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== Scroll Animations ==========
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.tech-card, .advantage-card, .application-card, .material-item, .process-step');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(el);
    });
}

// ========== Laser Effects ==========
function initLaserEffects() {
    // Laser beam pulse effect
    const laserBeams = document.querySelectorAll('.laser-beam');

    laserBeams.forEach((beam, index) => {
        beam.style.animationDelay = `${index * 0.5}s`;
    });

    // Parallax effect on mouse move
    const hero = document.querySelector('.hero');
    const laserBeamsParallax = document.querySelectorAll('.laser-beam');

    if (hero && laserBeamsParallax.length > 0) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            laserBeamsParallax.forEach((beam, index) => {
                const speed = (index + 1) * 5;
                beam.style.transform = `translateX(${x * speed}px)`;
            });
        });
    }

    // Add glow pulse to hero image
    const heroImage = document.querySelector('.laser-glow');
    if (heroImage) {
        setInterval(() => {
            heroImage.style.filter = 'drop-shadow(0 0 40px rgba(249, 115, 22, 0.6))';
            setTimeout(() => {
                heroImage.style.filter = 'drop-shadow(0 0 25px rgba(249, 115, 22, 0.4))';
            }, 500);
        }, 2000);
    }
}

// ========== Form Input Animations ==========
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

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
});

// ========== Typing Effect for Hero Subtitle ==========
document.addEventListener('DOMContentLoaded', () => {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (!heroSubtitle) return;

    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    heroSubtitle.style.borderRight = '2px solid #f97316';
    heroSubtitle.style.animation = 'blink 1s step-end infinite';

    let i = 0;
    const typeSpeed = 60;

    function typeWriter() {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, typeSpeed);
        } else {
            setTimeout(() => {
                heroSubtitle.style.borderRight = 'none';
            }, 2000);
        }
    }

    setTimeout(typeWriter, 1000);
});

// ========== Tech Cards Hover Effect ==========
document.addEventListener('DOMContentLoaded', () => {
    const techCards = document.querySelectorAll('.tech-card');

    techCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.tech-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.tech-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
});

// ========== Application Cards Hover Effect ==========
document.addEventListener('DOMContentLoaded', () => {
    const appCards = document.querySelectorAll('.application-card');

    appCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.application-icon');
            if (icon) {
                icon.style.transform = 'scale(1.15)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.application-icon');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
});

// ========== Process Steps Animation ==========
document.addEventListener('DOMContentLoaded', () => {
    const processSteps = document.querySelectorAll('.process-step');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    const stepNumber = entry.target.querySelector('.step-number');
                    if (stepNumber) {
                        stepNumber.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            stepNumber.style.transform = 'scale(1)';
                        }, 200);
                    }
                }, index * 100);
            }
        });
    }, observerOptions);

    processSteps.forEach(step => observer.observe(step));
});

// ========== Material Items Hover ==========
document.addEventListener('DOMContentLoaded', () => {
    const materialItems = document.querySelectorAll('.material-item');

    materialItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const icon = item.querySelector('.material-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) translateY(-5px)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        item.addEventListener('mouseleave', () => {
            const icon = item.querySelector('.material-icon');
            if (icon) {
                icon.style.transform = 'scale(1) translateY(0)';
            }
        });
    });
});

// Add blink animation and spinner to document
const style = document.createElement('style');
style.textContent = `
    @keyframes blink {
        50% { border-color: transparent; }
    }
    
    .spinner {
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }

    .process-step.visible .step-number {
        animation: stepPulse 0.5s ease;
    }

    @keyframes stepPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.15); }
    }
`;
document.head.appendChild(style);

// ========== Lazy Loading for Images ==========
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
});

// ========== Scroll Progress Indicator ==========
document.addEventListener('DOMContentLoaded', () => {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #f97316, #f59e0b, #fbbf24);
        z-index: 9999;
        transition: width 0.1s ease;
        width: 0%;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
    });
});
