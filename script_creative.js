// ==========================================
//   CREATIVE PORTFOLIO - ADVANCED JAVASCRIPT
// ==========================================

class CreativePortfolio {
    constructor() {
        this.currentSection = 'home';
        this.isLoading = true;
        this.cursor = null;
        this.particles = [];
        this.glitchInterval = null;
        
        this.init();
    }

    async init() {
        // Initialize all components
        await this.initPreloader();
        this.initCursor();
        this.initNavigation();
        this.initSkills();
        this.initProjects();
        this.initContact();
        this.initAnimations();
        this.initParticles();
        this.initTheme();
        this.initMobile();
        this.initTypingEffect();
        this.initScrollEffects();
        
        // Show first section
        this.showSection('home');
        
        console.log('🚀 Creative Portfolio Initialized Successfully!');
    }

    // ==========================================
    //   PRELOADER SYSTEM
    // ==========================================
    async initPreloader() {
        const preloader = document.querySelector('.preloader');
        const progress = document.querySelector('.progress');
        const glitchText = document.querySelector('.glitch-text');
        
        // Animate progress bar
        return new Promise((resolve) => {
            let width = 0;
            const interval = setInterval(() => {
                width += Math.random() * 15;
                if (width >= 100) {
                    width = 100;
                    clearInterval(interval);
                    setTimeout(() => {
                        this.hidePreloader(preloader, resolve);
                    }, 500);
                }
                progress.style.width = `${width}%`;
            }, 100);
        });
    }

    hidePreloader(preloader, callback) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            this.isLoading = false;
            document.body.style.cursor = 'none';
            callback();
        }, 500);
    }

    // ==========================================
    //   CUSTOM CURSOR SYSTEM
    // ==========================================
    initCursor() {
        this.cursor = document.querySelector('.cursor-follower');
        
        if (!this.cursor) {
            this.cursor = document.createElement('div');
            this.cursor.className = 'cursor-follower';
            document.body.appendChild(this.cursor);
        }

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        const speed = 0.1;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * speed;
            cursorY += (mouseY - cursorY) * speed;
            
            this.cursor.style.left = cursorX + 'px';
            this.cursor.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Cursor interactions
        const interactiveElements = 'a, button, .nav-link, .skill-category, .project-card, input, textarea';
        
        document.addEventListener('mouseover', (e) => {
            if (e.target.matches(interactiveElements)) {
                this.cursor.style.transform = 'scale(2)';
                this.cursor.style.background = 'var(--neon-purple)';
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.matches(interactiveElements)) {
                this.cursor.style.transform = 'scale(1)';
                this.cursor.style.background = 'var(--accent-primary)';
            }
        });
    }

    // ==========================================
    //   NAVIGATION SYSTEM
    // ==========================================
    initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const heroButtons = document.querySelectorAll('.hero-buttons .btn');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.showSection(section);
                this.setActiveNav(link);
            });
        });

        heroButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const section = button.getAttribute('data-section');
                if (section) {
                    this.showSection(section);
                    this.setActiveNavBySection(section);
                }
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.isLoading) return;
            
            const sections = ['home', 'about', 'skills', 'projects', 'contact'];
            const currentIndex = sections.indexOf(this.currentSection);
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % sections.length;
                this.showSection(sections[nextIndex]);
                this.setActiveNavBySection(sections[nextIndex]);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                const prevIndex = (currentIndex - 1 + sections.length) % sections.length;
                this.showSection(sections[prevIndex]);
                this.setActiveNavBySection(sections[prevIndex]);
            }
        });
    }

    showSection(sectionId) {
        // Hide all sections with fade out
        document.querySelectorAll('.section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            setTimeout(() => {
                section.classList.remove('active');
            }, 300);
        });

        // Show target section with fade in
        setTimeout(() => {
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                setTimeout(() => {
                    targetSection.style.opacity = '1';
                    targetSection.style.transform = 'translateY(0)';
                }, 50);
                
                this.currentSection = sectionId;
                this.triggerSectionAnimations(sectionId);
            }
        }, 300);
    }

    setActiveNav(activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }

    setActiveNavBySection(sectionId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
            }
        });
    }

    // ==========================================
    //   SKILLS SYSTEM
    // ==========================================
    initSkills() {
        const categories = document.querySelectorAll('.skill-category');
        const skillGroups = document.querySelectorAll('.skills-group');
        
        categories.forEach(category => {
            category.addEventListener('click', () => {
                const targetCategory = category.getAttribute('data-category');
                
                // Update active category
                categories.forEach(cat => cat.classList.remove('active'));
                category.classList.add('active');
                
                // Switch skill groups
                skillGroups.forEach(group => {
                    group.classList.remove('active');
                    if (group.getAttribute('data-group') === targetCategory) {
                        setTimeout(() => {
                            group.classList.add('active');
                            this.animateSkillBars();
                        }, 300);
                    }
                });
            });
        });
    }

    animateSkillBars() {
        const activeSkills = document.querySelectorAll('.skills-group.active .skill-bar');
        activeSkills.forEach((bar, index) => {
            setTimeout(() => {
                const level = bar.style.getPropertyValue('--level');
                bar.style.setProperty('--level', '0%');
                setTimeout(() => {
                    bar.style.setProperty('--level', level);
                }, 100);
            }, index * 200);
        });
    }

    // ==========================================
    //   PROJECTS SYSTEM
    // ==========================================
    initProjects() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                
                // Update active filter
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter projects
                this.filterProjects(filter, projectCards);
            });
        });
    }

    filterProjects(filter, cards) {
        cards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            if (shouldShow) {
                card.style.display = 'block';
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px) scale(0.8)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                }, index * 150);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px) scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // ==========================================
    //   CONTACT SYSTEM
    // ==========================================
    initContact() {
        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(form);
            });
            
            // Form input animations
            const inputs = form.querySelectorAll('input, textarea');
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
        }
    }

    async handleFormSubmission(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = `
            <span class="btn-text">Yuborilmoqda...</span>
            <span class="btn-icon"><i class="fas fa-spinner fa-spin"></i></span>
        `;
        submitBtn.disabled = true;
        
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success state
        submitBtn.innerHTML = `
            <span class="btn-text">Yuborildi!</span>
            <span class="btn-icon"><i class="fas fa-check"></i></span>
        `;
        
        // Create success notification
        this.showNotification('Xabaringiz muvaffaqiyatli yuborildi! 🎉', 'success');
        
        // Reset form
        setTimeout(() => {
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Style notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? 'var(--neon-green)' : 'var(--neon-blue)',
            color: 'var(--bg-primary)',
            padding: '1rem 1.5rem',
            borderRadius: 'var(--border-radius)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            zIndex: '9999',
            opacity: '0',
            transform: 'translateY(-20px)',
            transition: 'all 0.3s ease',
            fontWeight: '600',
            backdropFilter: 'blur(10px)'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 100);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => this.hideNotification(notification));

        // Auto remove
        setTimeout(() => this.hideNotification(notification), 5000);
    }

    hideNotification(notification) {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }

    // ==========================================
    //   ANIMATION SYSTEM
    // ==========================================
    initAnimations() {
        this.initScrollAnimations();
        this.initHoverEffects();
        this.initGlitchEffects();
        this.initCounterAnimations();
    }

    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Trigger specific animations
                    if (entry.target.classList.contains('stat-card')) {
                        this.animateCounter(entry.target.querySelector('.stat-number'));
                    }
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.story-card, .stat-card, .skill-item, .project-card, .contact-item').forEach(el => {
            observer.observe(el);
        });
    }

    initHoverEffects() {
        // Project cards tilt effect
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });

        // Terminal typing effect
        this.initTerminalEffect();
    }

    initTerminalEffect() {
        const commands = [
            { selector: '.command[data-text="whoami"]', text: 'whoami', delay: 1000 },
            { selector: '.command[data-text="cat skills.json"]', text: 'cat skills.json', delay: 3000 }
        ];

        commands.forEach(cmd => {
            const element = document.querySelector(cmd.selector);
            if (element) {
                setTimeout(() => {
                    this.typeWriter(element, cmd.text, 100);
                }, cmd.delay);
            }
        });
    }

    typeWriter(element, text, speed) {
        element.textContent = '';
        let i = 0;
        
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        };
        
        type();
    }

    initGlitchEffects() {
        const glitchElements = document.querySelectorAll('.section-title');
        
        glitchElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.startGlitch(element);
            });
            
            element.addEventListener('mouseleave', () => {
                this.stopGlitch();
            });
        });
    }

    startGlitch(element) {
        let iterations = 0;
        const originalText = element.textContent;
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        
        this.glitchInterval = setInterval(() => {
            element.textContent = originalText
                .split("")
                .map((letter, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return letters[Math.floor(Math.random() * 26)];
                })
                .join("");
                
            if (iterations >= originalText.length) {
                this.stopGlitch();
            }
            
            iterations += 1/3;
        }, 30);
    }

    stopGlitch() {
        if (this.glitchInterval) {
            clearInterval(this.glitchInterval);
            this.glitchInterval = null;
        }
    }

    initCounterAnimations() {
        // Already handled in scroll animations
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count')) || parseInt(element.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (element.textContent.replace(/\d/g, '') || '');
            } else {
                element.textContent = Math.floor(current) + (element.textContent.replace(/\d/g, '') || '');
                requestAnimationFrame(updateCounter);
            }
        };
        
        updateCounter();
    }

    // ==========================================
    //   PARTICLE SYSTEM
    // ==========================================
    initParticles() {
        const particleContainer = document.querySelector('.particles-bg');
        if (!particleContainer) return;

        this.createParticles(particleContainer);
        this.animateParticles();
    }

    createParticles(container) {
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position and properties
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            const size = Math.random() * 3 + 1;
            const speed = Math.random() * 2 + 0.5;
            
            Object.assign(particle.style, {
                position: 'absolute',
                left: x + 'px',
                top: y + 'px',
                width: size + 'px',
                height: size + 'px',
                background: Math.random() > 0.5 ? 'var(--neon-cyan)' : 'var(--neon-purple)',
                borderRadius: '50%',
                opacity: '0.3',
                pointerEvents: 'none',
                boxShadow: `0 0 ${size * 3}px currentColor`
            });
            
            this.particles.push({
                element: particle,
                x: x,
                y: y,
                speed: speed,
                size: size
            });
            
            container.appendChild(particle);
        }
    }

    animateParticles() {
        this.particles.forEach(particle => {
            particle.y -= particle.speed;
            
            if (particle.y < -10) {
                particle.y = window.innerHeight + 10;
                particle.x = Math.random() * window.innerWidth;
            }
            
            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
        });
        
        requestAnimationFrame(() => this.animateParticles());
    }

    // ==========================================
    //   THEME SYSTEM
    // ==========================================
    initTheme() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('light-theme');
                this.updateThemeColors();
            });
        }
    }

    updateThemeColors() {
        // Theme switching can be implemented here
        // For now, we'll keep the dark theme
    }

    // ==========================================
    //   MOBILE SYSTEM
    // ==========================================
    initMobile() {
        const hamburger = document.querySelector('.hamburger');
        const nav = document.querySelector('.nav');
        
        if (hamburger) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                nav.classList.toggle('mobile-open');
                document.body.classList.toggle('nav-open');
            });
        }
        
        // Close mobile nav when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                nav.classList.remove('mobile-open');
                document.body.classList.remove('nav-open');
            });
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                nav.classList.remove('mobile-open');
                document.body.classList.remove('nav-open');
            }
            
            // Update particles
            this.updateParticlesOnResize();
        });
    }

    updateParticlesOnResize() {
        this.particles.forEach(particle => {
            if (particle.x > window.innerWidth) {
                particle.x = Math.random() * window.innerWidth;
            }
        });
    }

    // ==========================================
    //   TYPING EFFECT
    // ==========================================
    initTypingEffect() {
        const typewriterElement = document.querySelector('.typewriter');
        if (typewriterElement) {
            const texts = ['DEVELOPER', 'DESIGNER', 'INNOVATOR', 'CREATOR'];
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            
            const type = () => {
                const currentText = texts[textIndex];
                
                if (isDeleting) {
                    typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                }
                
                let typeSpeed = isDeleting ? 50 : 100;
                
                if (!isDeleting && charIndex === currentText.length) {
                    typeSpeed = 2000;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    typeSpeed = 500;
                }
                
                setTimeout(type, typeSpeed);
            };
            
            setTimeout(type, 2000);
        }
    }

    // ==========================================
    //   SCROLL EFFECTS
    // ==========================================
    initScrollEffects() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            const scrolled = window.pageYOffset;
            
            // Parallax for particles
            const particles = document.querySelector('.particles-bg');
            if (particles) {
                particles.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
            
            // Update header on scroll
            const header = document.querySelector('.header');
            if (scrolled > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        });
    }

    // ==========================================
    //   SECTION ANIMATIONS
    // ==========================================
    triggerSectionAnimations(sectionId) {
        switch(sectionId) {
            case 'about':
                this.animateTimeline();
                break;
            case 'skills':
                setTimeout(() => this.animateSkillBars(), 500);
                break;
            case 'projects':
                this.animateProjects();
                break;
            default:
                break;
        }
    }

    animateTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 200);
        });
    }

    animateProjects() {
        const projects = document.querySelectorAll('.project-card');
        projects.forEach((project, index) => {
            setTimeout(() => {
                project.style.opacity = '1';
                project.style.transform = 'translateY(0) scale(1)';
            }, index * 150);
        });
    }
}

// ==========================================
//   UTILITY FUNCTIONS
// ==========================================
class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    static randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    static lerp(start, end, factor) {
        return start + (end - start) * factor;
    }
}

// ==========================================
//   AUDIO SYSTEM (Optional)
// ==========================================
class AudioSystem {
    constructor() {
        this.sounds = {};
        this.enabled = false;
    }

    load(name, src) {
        this.sounds[name] = new Audio(src);
        this.sounds[name].preload = 'auto';
    }

    play(name, volume = 0.1) {
        if (this.enabled && this.sounds[name]) {
            this.sounds[name].volume = volume;
            this.sounds[name].currentTime = 0;
            this.sounds[name].play().catch(() => {
                // Ignore audio play errors
            });
        }
    }

    toggle() {
        this.enabled = !this.enabled;
    }
}

// ==========================================
//   PERFORMANCE MONITOR (Optional)
// ==========================================
class PerformanceMonitor {
    constructor() {
        this.fps = 0;
        this.lastTime = Date.now();
        this.frameCount = 0;
        
        if (window.location.hash === '#debug') {
            this.showDebugInfo();
        }
    }

    update() {
        this.frameCount++;
        const now = Date.now();
        
        if (now - this.lastTime >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastTime = now;
            
            if (this.debugElement) {
                this.debugElement.textContent = `FPS: ${this.fps}`;
            }
        }
        
        requestAnimationFrame(() => this.update());
    }

    showDebugInfo() {
        this.debugElement = document.createElement('div');
        this.debugElement.style.cssText = `
            position: fixed;
            top: 10px;
            left: 10px;
            background: rgba(0, 0, 0, 0.8);
            color: var(--neon-green);
            padding: 10px;
            border-radius: 5px;
            font-family: monospace;
            z-index: 10000;
            pointer-events: none;
        `;
        document.body.appendChild(this.debugElement);
        this.update();
    }
}

// ==========================================
//   INITIALIZE APPLICATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main portfolio
    window.portfolio = new CreativePortfolio();
    
    // Optional systems
    window.audioSystem = new AudioSystem();
    window.performanceMonitor = new PerformanceMonitor();
    
    // Add custom styles for animations
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        .animate-in {
            animation: slideInUp 0.6s ease-out forwards;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        .nav.mobile-open {
            position: fixed;
            top: var(--header-height);
            left: 0;
            width: 100%;
            height: calc(100vh - var(--header-height));
            background: var(--bg-primary);
            backdrop-filter: blur(20px);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 2rem;
            z-index: 999;
        }
        
        body.nav-open {
            overflow: hidden;
        }
        
        @media (max-width: 768px) {
            .nav {
                display: none;
            }
            
            .nav.mobile-open {
                display: flex;
            }
            
            body {
                cursor: auto !important;
            }
            
            .cursor-follower {
                display: none;
            }
        }
        
        .header.scrolled {
            background: rgba(10, 10, 10, 0.95);
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        }
        
        .timeline-item {
            opacity: 0;
            transform: translateX(-30px);
            transition: all 0.6s ease-out;
        }
        
        .project-card {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
            transition: all 0.6s ease-out;
        }
    `;
    
    document.head.appendChild(additionalStyles);
    
    // Console welcome message
    console.log(`
    🌟 Creative Portfolio Initialized
    --------------------------------
    🚀 Advanced animations loaded
    🎨 Custom cursor active
    ⚡ Performance optimized
    🎵 Audio system ready
    
    Press F12 and add #debug to URL for performance stats
    Use Arrow keys for navigation
    `);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CreativePortfolio, Utils, AudioSystem, PerformanceMonitor };
}
