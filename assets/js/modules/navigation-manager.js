// Navigation Manager Module
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.initNavbarScroll();
        this.initBackToTop();
        this.initScrollDirection();
    }

    initNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
        });

        const navbarToggler = document.querySelector('.navbar-toggler');
        if (navbarToggler) {
            navbarToggler.addEventListener('click', () => {
                navbar.classList.toggle('mobile-open');
            });
        }
    }

    initBackToTop() {
        const backToTop = document.createElement('button');
        backToTop.className = 'btn btn-primary back-to-top';
        backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
        backToTop.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            z-index: 1000;
            display: none;
        `;

        document.body.appendChild(backToTop);

        window.addEventListener('scroll', () => {
            backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    initScrollDirection() {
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
    }
}