// AI Assistant Module
class AIAssistant {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.responses = this.getResponses();
        this.init();
    }

    getResponses() {
        return {
            pricing: "We offer three main plans: Starter ($29/mo), Professional ($79/mo), and Enterprise (custom pricing). All yearly plans include a 20% discount. Would you like more details?",
            demo: "You can schedule a demo by clicking the 'Live Demo' button on our website or emailing us at demo@saaspro.com. Our demos typically last 30-45 minutes.",
            features: "Our key features include AI automation, predictive analytics, real-time dashboards, enterprise security, and 500+ integrations. Which feature would you like to learn more about?",
            hello: "Hello! I'm here to help you with pricing, features, demos, or any other inquiries about our platform.",
            default: "Thank you for your message! I'm here to help you learn more about our SaaS platform. Feel free to ask about pricing, features, or scheduling a demo."
        };
    }

    init() {
        this.aiToggleBtn = document.getElementById('aiToggleBtn');
        this.aiChatWindow = document.getElementById('aiChatWindow');
        this.aiCloseBtn = document.querySelector('.ai-close-btn');
        this.aiSendBtn = document.getElementById('aiSendBtn');
        this.aiInput = document.getElementById('aiInput');
        this.aiChatBody = document.getElementById('aiChatBody');

        if (this.aiToggleBtn) {
            this.setupEventListeners();
            this.addMessage('ai', 'Hello! I\'m your AI assistant. How can I help you today?');
        }
    }

    setupEventListeners() {
        this.aiToggleBtn.addEventListener('click', () => this.toggleChat());
        this.aiCloseBtn.addEventListener('click', () => this.closeChat());
        this.aiSendBtn.addEventListener('click', () => this.sendMessage());
        this.aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.sendMessage();
            }
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        this.aiChatWindow.classList.toggle('active', this.isOpen);
        if (this.isOpen) this.aiInput.focus();
    }

    closeChat() {
        this.isOpen = false;
        this.aiChatWindow.classList.remove('active');
    }

    sendMessage() {
        const message = this.aiInput.value.trim();
        if (!message) return;

        this.addMessage('user', message);
        this.aiInput.value = '';
        this.showTypingIndicator();

        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.getAIResponse(message);
            this.addMessage('ai', response);
        }, 1000 + Math.random() * 500);
    }

    addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ai-${sender}`;
        messageDiv.innerHTML = `<p>${text}</p>`;

        this.aiChatBody.appendChild(messageDiv);
        this.aiChatBody.scrollTop = this.aiChatBody.scrollHeight;
    }

    getAIResponse(message) {
        const lowerMsg = message.toLowerCase();

        if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('plan')) {
            return this.responses.pricing;
        } else if (lowerMsg.includes('demo') || lowerMsg.includes('schedule') || lowerMsg.includes('meeting')) {
            return this.responses.demo;
        } else if (lowerMsg.includes('feature') || lowerMsg.includes('what can') || lowerMsg.includes('capability')) {
            return this.responses.features;
        } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
            return this.responses.hello;
        } else {
            return this.responses.default;
        }
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        this.aiChatBody.appendChild(typingDiv);
        this.aiChatBody.scrollTop = this.aiChatBody.scrollHeight;
    }

    hideTypingIndicator() {
        const typingDiv = document.getElementById('typingIndicator');
        if (typingDiv) typingDiv.remove();
    }
}