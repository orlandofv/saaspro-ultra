// Help Center Module
class HelpCenterManager {
    constructor() {
        this.init();
    }

    init() {
        this.initSearch();
        this.initChat();
        this.initFAQ();
        this.initRecentlyViewed();
    }

    initSearch() {
        const searchInput = document.getElementById('helpSearch');
        const searchButton = document.querySelector('.search-box button');

        if (searchInput && searchButton) {
            searchButton.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });
        }
    }

    initChat() {
        const openAiAssistant = document.getElementById('openAiAssistant');
        const chatWidget = document.getElementById('liveChatWidget');

        if (openAiAssistant && chatWidget) {
            openAiAssistant.addEventListener('click', () => {
                chatWidget.classList.add('active');
            });

            const closeChat = document.getElementById('closeChat');
            if (closeChat) {
                closeChat.addEventListener('click', () => {
                    chatWidget.classList.remove('active');
                });
            }

            this.initChatMessages();
        }
    }

    initChatMessages() {
        const sendMessage = document.getElementById('sendMessage');
        const chatInput = document.getElementById('chatInput');

        if (sendMessage && chatInput) {
            sendMessage.addEventListener('click', () => this.sendChatMessage());
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendChatMessage();
            });
        }
    }

    initFAQ() {
        document.querySelectorAll('.faq-item').forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            if (question && answer) {
                question.addEventListener('click', () => {
                    item.classList.toggle('active');
                    answer.style.maxHeight = item.classList.contains('active') 
                        ? answer.scrollHeight + 'px' 
                        : '0';
                });
            }
        });
    }

    initRecentlyViewed() {
        this.displayRecentlyViewed();
        this.trackArticleViews();
    }

    performSearch() {
        const searchTerm = document.getElementById('helpSearch')?.value.trim();
        if (searchTerm) {
            this.showSearchResults(searchTerm);
        }
    }

    sendChatMessage() {
        // Chat message implementation
    }

    displayRecentlyViewed() {
        const viewed = JSON.parse(sessionStorage.getItem('viewedArticles') || '[]');
        if (viewed.length > 0) {
            // Display implementation
        }
    }

    trackArticleViews() {
        document.querySelectorAll('.article-title, .article-card h5 a').forEach(link => {
            link.addEventListener('click', () => {
                const articleTitle = link.textContent;
                const viewed = JSON.parse(sessionStorage.getItem('viewedArticles') || '[]');
                viewed.unshift({
                    title: articleTitle,
                    url: link.href,
                    timestamp: new Date().toISOString()
                });
                sessionStorage.setItem('viewedArticles', JSON.stringify(viewed.slice(0, 5)));
            });
        });
    }

    showSearchResults(term) {
        // Search results implementation
    }
}

// Initialize if on help center page
if (document.querySelector('.help-container')) {
    document.addEventListener('DOMContentLoaded', () => {
        new HelpCenterManager();
    });
}