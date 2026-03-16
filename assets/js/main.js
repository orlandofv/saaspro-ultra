// ============================================================================
// SaaSPro Ultra - Main Application JavaScript
// ============================================================================

// Main App Class
class SaaSProApp {
    constructor() {
        this.modules = {};
        this.init();
    }

    async init() {
        try {
            // Load and initialize core modules first
            await this.loadCoreModules();
            
            // Initialize all modules
            this.modules = {
                themeSwitcher: new ThemeSwitcher(),
                search: new SearchSystem(),
                aiAssistant: new AIAssistant(),
                animations: new AnimationManager(),
                navigation: new NavigationManager(),
                forms: new FormManager(),
                cookies: new CookieManager()
            };

            // Initialize core functionality
            this.initCore();
            
            // Initialize page-specific modules
            this.initPageSpecificModules();
            
            console.log('SaaSPro Ultra initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize SaaSPro Ultra:', error);
            // Fallback to basic functionality if modules fail
            this.initFallback();
        }
    }

    async loadCoreModules() {
        // Define module dependencies
        const modulePromises = [];
        
        // Load modules dynamically if they don't exist
        if (typeof ThemeSwitcher === 'undefined') {
            modulePromises.push(this.loadModule('theme-switcher'));
        }
        
        if (typeof SearchSystem === 'undefined') {
            modulePromises.push(this.loadModule('search-system'));
        }
        
        if (typeof AIAssistant === 'undefined') {
            modulePromises.push(this.loadModule('ai-assistant'));
        }
        
        if (modulePromises.length > 0) {
            await Promise.all(modulePromises);
        }
    }

    loadModule(moduleName) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `assets/js/modules/${moduleName}.js`;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    initCore() {
        // Preloader
        this.initPreloader();
        
        // Smooth scrolling
        this.initSmoothScrolling();
        
        // Particles.js (if available)
        if (typeof particlesJS !== 'undefined') {
            this.initParticles();
        }
        
        // AOS initialization
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                offset: 100,
                mirror: true,
                anchorPlacement: 'top-bottom'
            });
        }
    }

    initPageSpecificModules() {
        // Initialize documentation manager if on docs page
        if (document.querySelector('.docs-container') && typeof DocumentationManager !== 'undefined') {
            this.modules.documentation = new DocumentationManager();
        }
        
        // Initialize help center manager if on help page
        if (document.querySelector('.help-container') && typeof HelpCenterManager !== 'undefined') {
            this.modules.helpCenter = new HelpCenterManager();
        }
        
        // Initialize dashboard manager if on dashboard page
        if (document.querySelector('.dashboard-container') && typeof DashboardManager !== 'undefined') {
            this.modules.dashboard = new DashboardManager();
        }
    }

    initPreloader() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const preloader = document.getElementById('preloader');
                if (preloader) {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        if (typeof AOS !== 'undefined') AOS.refresh();
                    }, 500);
                }
            }, 1000);
        });
    }

    initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href !== '') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        window.scrollTo({
                            top: target.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    initParticles() {
        if (typeof particlesJS === 'undefined' || !document.getElementById('particles-js')) return;
        
        particlesJS('particles-js', {
            particles: {
                number: { 
                    value: 80, 
                    density: { 
                        enable: true, 
                        value_area: 800 
                    } 
                },
                color: { 
                    value: "#4361ee" 
                },
                shape: { 
                    type: "circle" 
                },
                opacity: { 
                    value: 0.5, 
                    random: true 
                },
                size: { 
                    value: 3, 
                    random: true 
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#4361ee",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { 
                        enable: true, 
                        mode: "grab" 
                    },
                    onclick: { 
                        enable: true, 
                        mode: "push" 
                    }
                }
            },
            retina_detect: true
        });
    }

    initFallback() {
        // Fallback basic functionality if modules fail
        console.log('Initializing fallback functionality');
        
        // Basic smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href !== '') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
        
        // Basic theme switcher fallback
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('light-mode');
                document.body.classList.toggle('dark-mode');
                localStorage.setItem('theme', 
                    document.body.classList.contains('light-mode') ? 'light' : 'dark'
                );
            });
        }
        
        // Basic form validation
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', function(e) {
                const required = this.querySelectorAll('[required]');
                let valid = true;
                
                required.forEach(field => {
                    if (!field.value.trim()) {
                        valid = false;
                        field.classList.add('is-invalid');
                    }
                });
                
                if (!valid) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            });
        });
    }

    // Get module instance
    getModule(moduleName) {
        return this.modules[moduleName];
    }
}

// Utility functions
window.Utils = {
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
    },

    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    formatNumber(num) {
        return new Intl.NumberFormat().format(num);
    },

    formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    },

    isMobile() {
        return window.innerWidth <= 768;
    },

    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },
    
    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    },
    
    formatDate(date, format = 'short') {
        const d = new Date(date);
        const options = {
            short: { year: 'numeric', month: 'short', day: 'numeric' },
            long: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' },
            time: { hour: '2-digit', minute: '2-digit' }
        };
        
        return d.toLocaleDateString('en-US', options[format] || options.short);
    }
};

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error caught:', e.error);
    // You could send this to an error tracking service
    // Example: Sentry.captureException(e.error);
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if dependencies are loaded
    const dependencies = ['bootstrap'];
    let dependenciesLoaded = true;
    
    dependencies.forEach(dep => {
        if (!window[dep]) {
            console.warn(`Dependency ${dep} not loaded`);
            dependenciesLoaded = false;
        }
    });
    
    if (dependenciesLoaded) {
        // Initialize main application
        window.app = new SaaSProApp();
        
        // Add window resize handler for AOS
        window.addEventListener('resize', () => {
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        });
        
        // Add scroll direction tracking
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            const st = window.pageYOffset || document.documentElement.scrollTop;
            if (st > lastScrollTop) {
                document.body.classList.remove('scrolling-up');
                document.body.classList.add('scrolling-down');
            } else {
                document.body.classList.remove('scrolling-down');
                document.body.classList.add('scrolling-up');
            }
            lastScrollTop = st <= 0 ? 0 : st;
        });
        
    } else {
        console.error('Required dependencies not loaded. Initializing fallback mode.');
        const fallbackApp = new SaaSProApp();
        fallbackApp.initFallback();
    }
});

// Make SaaSProApp globally accessible
window.SaaSProApp = SaaSProApp;

// Export for module systems (if using ES6 modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SaaSProApp, Utils };
}
