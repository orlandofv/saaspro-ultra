// Theme Switcher Module
class ThemeSwitcher {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;

        this.icon = themeToggle.querySelector('i');
        this.applyTheme();
        this.setupEventListeners();
    }

    applyTheme() {
        document.body.className = this.currentTheme + '-mode';
        if (this.icon) {
            this.icon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;

        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', this.currentTheme);
        this.applyTheme();

        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.style.transform = 'rotate(180deg)';
            setTimeout(() => {
                themeToggle.style.transform = 'rotate(0)';
            }, 300);
        }

        // Refresh animations on theme change
        setTimeout(() => {
            if (typeof AOS !== 'undefined') AOS.refresh();
        }, 100);
    }
}