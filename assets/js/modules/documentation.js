// Documentation Module
class DocumentationManager {
    constructor() {
        this.init();
    }

    init() {
        this.initSearch();
        this.initCodeCopy();
        this.initSidebar();
        this.initExamples();
        this.initFeedback();
        this.initHashNavigation();
    }

    initSearch() {
        const searchInput = document.getElementById('docsSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.filterContent(e.target.value));
        }
    }

    initCodeCopy() {
        document.querySelectorAll('pre code').forEach(codeBlock => {
            const copyButton = this.createCopyButton();
            const pre = codeBlock.parentNode;
            pre.style.position = 'relative';
            pre.appendChild(copyButton);

            copyButton.addEventListener('click', () => this.copyCode(codeBlock, copyButton));
        });
    }

    initSidebar() {
        const sidebarToggle = document.createElement('button');
        sidebarToggle.className = 'sidebar-toggle';
        sidebarToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.appendChild(sidebarToggle);

        sidebarToggle.addEventListener('click', () => {
            const sidebar = document.querySelector('.docs-sidebar');
            sidebar.classList.toggle('active');
            sidebarToggle.innerHTML = sidebar.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    initExamples() {
        document.querySelectorAll('[data-toggle="example"]').forEach(button => {
            button.addEventListener('click', () => {
                const endpoint = button.getAttribute('data-endpoint');
                this.showExample(endpoint);
            });
        });
    }

    initFeedback() {
        document.querySelectorAll('.feedback-btn').forEach(button => {
            button.addEventListener('click', () => {
                const rating = button.getAttribute('data-rating');
                this.sendFeedback(rating);
            });
        });
    }

    initHashNavigation() {
        window.addEventListener('load', () => {
            const hash = window.location.hash;
            if (hash) {
                setTimeout(() => {
                    const target = document.querySelector(hash);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                        this.updateActiveLink(hash);
                    }
                }, 100);
            }
        });
    }

    filterContent(searchTerm) {
        // Implementation for filtering documentation content
    }

    createCopyButton() {
        const button = document.createElement('button');
        button.className = 'copy-code-btn';
        button.innerHTML = '<i class="fas fa-copy"></i>';
        button.title = 'Copy code';
        button.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            z-index: 10;
            opacity: 0.7;
            transition: opacity 0.3s ease;
        `;
        return button;
    }

    copyCode(codeBlock, button) {
        const code = codeBlock.textContent;
        navigator.clipboard.writeText(code).then(() => {
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i>';
            button.style.opacity = '1';
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.opacity = '0.7';
            }, 2000);
        });
    }

    showExample(endpoint) {
        // Example showing implementation
    }

    sendFeedback(rating) {
        // Feedback implementation
    }

    updateActiveLink(targetId) {
        document.querySelectorAll('.menu-section a').forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.querySelector(`.menu-section a[href="${targetId}"]`);
        if (activeLink) activeLink.classList.add('active');
    }
}

// Initialize if on documentation page
if (document.querySelector('.docs-container')) {
    document.addEventListener('DOMContentLoaded', () => {
        new DocumentationManager();
    });
}