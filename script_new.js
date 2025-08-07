// Modern Portfolio JavaScript with Clean Minimalist Functionality

class Portfolio {
    constructor() {
        this.currentSection = 'home';
        this.isMenuOpen = false;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupPortfolioFilter();
        this.setupContactForm();
        this.setupAnimations();
        this.setupMobileMenu();
        this.setupScrollEffects();
        
        // Initialize first section
        this.showSection('home');
        
        console.log('Portfolio initialized successfully!');
    }

    // Navigation Management
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const heroButtons = document.querySelectorAll('.hero-buttons button');

        // Handle navigation clicks
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.showSection(section);
                this.updateActiveNav(link);
                
                // Close mobile menu if open
                if (this.isMenuOpen) {
                    this.toggleMobileMenu();
                }
            });
        });

        // Handle hero button clicks
        heroButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const target = button.getAttribute('data-target');
                if (target) {
                    this.showSection(target);
                    this.updateActiveNavBySection(target);
                }
            });
        });
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            
            // Add fade-in animation
            targetSection.style.opacity = '0';
            setTimeout(() => {
                targetSection.style.opacity = '1';
                targetSection.style.transition = 'opacity 0.5s ease-out';
            }, 50);
        }
    }

    updateActiveNav(clickedLink) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        clickedLink.classList.add('active');
    }

    updateActiveNavBySection(sectionId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
            }
        });
    }

    // Portfolio Filter System
    setupPortfolioFilter() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update active filter button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Filter portfolio items
                portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                            item.style.transition = 'all 0.3s ease-out';
                        }, Math.random() * 200);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Contact Form Handler
    setupContactForm() {
        const form = document.querySelector('.contact-form');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        }
    }

    async handleFormSubmit(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
        submitButton.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success feedback
            this.showNotification('Xabaringiz muvaffaqiyatli yuborildi!', 'success');
            form.reset();
            
        } catch (error) {
            // Error feedback
            this.showNotification('Xatolik yuz berdi. Qaytadan urinib ko\'ring.', 'error');
        } finally {
            // Restore button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }

    // Notification System
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation' : 'info'}-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '0.5rem',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            zIndex: '9999',
            opacity: '0',
            transform: 'translateY(-20px)',
            transition: 'all 0.3s ease-out'
        });
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }

    // Mobile Menu Management
    setupMobileMenu() {
        // Create mobile menu toggle if not exists
        if (!document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '<i class="fas fa-bars"></i>';
            
            Object.assign(toggle.style, {
                display: 'none',
                position: 'fixed',
                top: '20px',
                left: '20px',
                background: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                fontSize: '1.125rem',
                cursor: 'pointer',
                zIndex: '1001',
                transition: 'all 0.3s ease-out'
            });
            
            document.body.appendChild(toggle);
            
            toggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }
        
        // Show/hide toggle based on screen size
        this.updateMobileMenuVisibility();
        window.addEventListener('resize', () => {
            this.updateMobileMenuVisibility();
        });
    }

    toggleMobileMenu() {
        const sidenav = document.querySelector('.sidenav');
        const toggle = document.querySelector('.mobile-menu-toggle');
        
        this.isMenuOpen = !this.isMenuOpen;
        
        if (this.isMenuOpen) {
            sidenav.classList.add('active');
            toggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            sidenav.classList.remove('active');
            toggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }

    updateMobileMenuVisibility() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        if (toggle) {
            toggle.style.display = window.innerWidth <= 768 ? 'block' : 'none';
        }
        
        // Close mobile menu if screen becomes larger
        if (window.innerWidth > 768 && this.isMenuOpen) {
            this.toggleMobileMenu();
        }
    }

    // Animation Effects
    setupAnimations() {
        this.observeElements();
        this.setupHoverEffects();
        this.setupSkillTagAnimations();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, { threshold: 0.1 });

        // Observe elements for animation
        document.querySelectorAll('.service-card, .portfolio-item, .contact-card, .stat-item').forEach(el => {
            observer.observe(el);
        });
    }

    setupHoverEffects() {
        // Service cards hover effect
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Portfolio items parallax effect
        document.querySelectorAll('.portfolio-item').forEach(item => {
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    setupSkillTagAnimations() {
        document.querySelectorAll('.skill-tag').forEach(tag => {
            tag.addEventListener('click', () => {
                tag.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    tag.style.transform = 'scale(1)';
                }, 150);
            });
        });
    }

    // Scroll Effects
    setupScrollEffects() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            // Parallax effect for floating elements
            document.querySelectorAll('.float-element').forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
            
            ticking = false;
        };
        
        const requestScrollTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestScrollTick);
    }

    // Utility Methods
    debounce(func, wait) {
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

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
}

// Typing Effect for Hero Section
class TypingEffect {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.currentText = '';
        this.isDeleting = false;
        
        if (this.element) {
            this.type();
        }
    }

    type() {
        const fullText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.currentText = fullText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.currentText = fullText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }
        
        this.element.innerHTML = this.currentText + '<span class="typing-cursor">|</span>';
        
        let typeSpeed = this.speed;
        
        if (this.isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!this.isDeleting && this.charIndex === fullText.length) {
            typeSpeed = 2000; // Pause at end
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
}

// Statistics Counter
class Counter {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.speed = 200;
        this.observeCounters();
    }

    observeCounters() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.7 });

        this.counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounter(counter) {
        const target = +counter.getAttribute('data-target') || +counter.innerText.replace(/[^\d]/g, '');
        const increment = target / this.speed;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            const suffix = counter.innerText.replace(/[0-9]/g, '');
            
            if (current >= target) {
                counter.innerText = target + suffix;
                clearInterval(timer);
            } else {
                counter.innerText = Math.ceil(current) + suffix;
            }
        }, 1);
    }
}

// Loading Screen
class LoadingScreen {
    constructor() {
        this.createLoader();
        this.hideLoader();
    }

    createLoader() {
        const loader = document.createElement('div');
        loader.id = 'loading-screen';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <h3>Yuklanmoqda...</h3>
            </div>
        `;
        
        Object.assign(loader.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'var(--background)',
            zIndex: '9999',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        });

        document.body.appendChild(loader);
    }

    hideLoader() {
        window.addEventListener('load', () => {
            const loader = document.getElementById('loading-screen');
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(loader);
                }, 500);
            }
        });
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main portfolio
    const portfolio = new Portfolio();
    
    // Initialize counter animation
    const counter = new Counter();
    
    // Initialize loading screen
    const loadingScreen = new LoadingScreen();
    
    // Initialize typing effect if profession element exists
    const professionElement = document.querySelector('.profession');
    if (professionElement) {
        const typingTexts = [
            'Full-Stack Developer',
            'Frontend Developer',
            'Backend Developer',
            'UI/UX Designer'
        ];
        new TypingEffect(professionElement, typingTexts, 150);
    }
    
    // Add custom CSS for additional effects
    const style = document.createElement('style');
    style.textContent = `
        .typing-cursor {
            animation: blink 1s infinite;
        }
        
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
        
        .loader-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid var(--border-color);
            border-top: 4px solid var(--primary-color);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 1rem;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .loader-content {
            text-align: center;
        }
        
        .loader-content h3 {
            color: var(--text-secondary);
            font-weight: 500;
        }
        
        .mobile-menu-toggle:hover {
            transform: scale(1.05);
        }
        
        .notification {
            font-family: var(--font-primary);
            font-size: var(--font-size-sm);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: block !important;
            }
        }
    `;
    
    document.head.appendChild(style);
});

// Global utility functions
window.showSection = (sectionId) => {
    if (window.portfolioInstance) {
        window.portfolioInstance.showSection(sectionId);
    }
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Portfolio, TypingEffect, Counter, LoadingScreen };
}
