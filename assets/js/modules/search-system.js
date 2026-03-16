// Search System Module
class SearchSystem {
    constructor() {
        this.pages = this.getPageData();
        this.init();
    }

    getPageData() {
        return {
            home: {
                title: 'Home - Main Landing Page',
                content: 'AI-powered SaaS platform with particles animation, glassmorphism design, and real-time dashboard preview.',
                url: 'index.html',
                keywords: ['home', 'landing', 'hero', 'dashboard', 'ai', 'features']
            },
            features: {
                title: 'Features - AI Automation & Analytics',
                content: 'Discover our AI automation, predictive analytics, real-time dashboard, enterprise security, and 500+ integrations.',
                url: 'features.html',
                keywords: ['features', 'ai', 'automation', 'analytics', 'dashboard', 'security']
            },
            // ... add more pages as needed
        };
    }

    init() {
        this.searchToggle = document.getElementById('searchToggle');
        this.closeSearch = document.getElementById('closeSearch');
        this.searchOverlay = document.getElementById('searchOverlay');
        this.searchInput = document.getElementById('searchInput');
        this.searchButton = document.getElementById('searchButton');
        this.resultsList = document.getElementById('resultsList');

        if (this.searchToggle) {
            this.setupEventListeners();
            this.setupSuggestionTags();
        }
    }

    setupEventListeners() {
        this.searchToggle?.addEventListener('click', () => this.openSearch());
        this.closeSearch?.addEventListener('click', () => this.closeSearchModal());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeSearchModal();
            if (e.key === '/' && !this.searchOverlay?.classList.contains('active')) {
                e.preventDefault();
                this.openSearch();
            }
        });

        this.searchInput?.addEventListener('input', (e) => this.performSearch(e.target.value));
        this.searchButton?.addEventListener('click', () => this.performSearch(this.searchInput.value));

        this.searchOverlay?.addEventListener('click', (e) => {
            if (e.target === this.searchOverlay) this.closeSearchModal();
        });
    }

    setupSuggestionTags() {
        document.querySelectorAll('.suggestion-tags .badge').forEach(tag => {
            tag.addEventListener('click', () => {
                const searchTerm = tag.getAttribute('data-search');
                this.searchInput.value = searchTerm;
                this.performSearch(searchTerm);
            });
        });
    }

    openSearch() {
        this.searchOverlay.classList.add('active');
        this.searchInput.focus();
        document.body.style.overflow = 'hidden';
    }

    closeSearchModal() {
        this.searchOverlay.classList.remove('active');
        this.searchInput.value = '';
        this.resultsList.innerHTML = '';
        document.body.style.overflow = '';
    }

    performSearch(query) {
        if (!query.trim()) {
            this.resultsList.innerHTML = '<p class="text-muted text-center">Type something to search...</p>';
            return;
        }

        const results = [];
        const searchTerms = query.toLowerCase().split(' ');

        Object.entries(this.pages).forEach(([pageId, page]) => {
            let score = 0;

            // Check title
            if (page.title.toLowerCase().includes(query.toLowerCase())) score += 3;
            // Check content
            if (page.content.toLowerCase().includes(query.toLowerCase())) score += 2;
            // Check keywords
            page.keywords.forEach(keyword => {
                searchTerms.forEach(term => {
                    if (keyword.includes(term)) score += 1;
                });
            });
            // Check URL
            if (page.url.toLowerCase().includes(query.toLowerCase())) score += 1;

            if (score > 0) {
                results.push({ ...page, score, pageId });
            }
        });

        results.sort((a, b) => b.score - a.score);
        this.displayResults(results, query);
    }

    displayResults(results, query) {
        if (results.length === 0) {
            this.resultsList.innerHTML = `
                <div class="text-center py-4">
                    <i class="fas fa-search fa-2x text-muted mb-3"></i>
                    <p class="text-muted">No results found for "<strong>${query}</strong>"</p>
                    <p class="text-muted small">Try searching for: features, pricing, dashboard, or support</p>
                </div>
            `;
            return;
        }

        let html = '<h6 class="text-muted mb-3">Search Results:</h6>';
        results.forEach(result => {
            html += `
                <div class="result-item" onclick="window.location.href='${result.url}'">
                    <h6>${result.title}</h6>
                    <p>${result.content.substring(0, 150)}...</p>
                    <small class="text-primary">${result.url}</small>
                </div>
            `;
        });

        this.resultsList.innerHTML = html;
    }
}