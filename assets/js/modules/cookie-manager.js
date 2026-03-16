// Cookie Manager Module
class CookieManager {
    constructor() {
        this.cookiesAccepted = localStorage.getItem('cookiesAccepted');
        this.init();
    }

    init() {
        if (!this.cookiesAccepted) {
            this.showCookiePopup();
        }
    }

    showCookiePopup() {
        const cookiesPopup = document.createElement('div');
        cookiesPopup.className = 'cookies-popup active';
        cookiesPopup.innerHTML = `
            <div class="cookies-content">
                <div class="cookies-header">
                    <h5><i class="fas fa-cookie-bite me-2"></i>Cookie Preferences</h5>
                </div>
                <div class="cookies-body">
                    <p>We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. By clicking "Accept All", you consent to our use of cookies.</p>
                    <div class="cookies-settings">
                        ${this.getCookieOptions()}
                    </div>
                </div>
                <div class="cookies-footer">
                    <button class="btn btn-outline-light" id="customizeCookies">Customize</button>
                    <button class="btn btn-primary" id="acceptAllCookies">Accept All</button>
                    <a href="cookies.html" class="btn btn-link text-decoration-none">Learn More</a>
                </div>
            </div>
        `;

        document.body.appendChild(cookiesPopup);
        this.setupCookieEvents(cookiesPopup);
        this.addCookieStyles();
    }

    getCookieOptions() {
        return `
            <div class="cookie-option">
                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" id="essentialCookies" checked disabled>
                    <label class="form-check-label" for="essentialCookies">
                        <strong>Essential Cookies</strong>
                        <small class="d-block text-muted">Required for basic functionality</small>
                    </label>
                </div>
            </div>
            <div class="cookie-option">
                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" id="analyticsCookies" checked>
                    <label class="form-check-label" for="analyticsCookies">
                        <strong>Analytics Cookies</strong>
                        <small class="d-block text-muted">Help us improve our services</small>
                    </label>
                </div>
            </div>
            <div class="cookie-option">
                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" id="marketingCookies">
                    <label class="form-check-label" for="marketingCookies">
                        <strong>Marketing Cookies</strong>
                        <small class="d-block text-muted">Personalized advertising</small>
                    </label>
                </div>
            </div>
        `;
    }

    setupCookieEvents(popup) {
        const customizeBtn = popup.querySelector('#customizeCookies');
        const acceptAllBtn = popup.querySelector('#acceptAllCookies');
        const settingsDiv = popup.querySelector('.cookies-settings');
        const analyticsCheckbox = popup.querySelector('#analyticsCookies');
        const marketingCheckbox = popup.querySelector('#marketingCookies');

        customizeBtn.addEventListener('click', () => {
            settingsDiv.classList.toggle('show');
            customizeBtn.textContent = settingsDiv.classList.contains('show') 
                ? 'Hide Settings' 
                : 'Customize';
        });

        acceptAllBtn.addEventListener('click', () => {
            this.savePreferences(true, true);
            this.hidePopup(popup);
            if (analyticsCheckbox.checked) this.initAnalytics();
        });

        // Custom save button
        const saveBtn = document.createElement('button');
        saveBtn.className = 'btn btn-primary d-none';
        saveBtn.textContent = 'Save Preferences';
        popup.querySelector('.cookies-footer').appendChild(saveBtn);

        analyticsCheckbox?.addEventListener('change', () => saveBtn.classList.remove('d-none'));
        marketingCheckbox?.addEventListener('change', () => saveBtn.classList.remove('d-none'));

        saveBtn.addEventListener('click', () => {
            this.savePreferences(analyticsCheckbox.checked, marketingCheckbox.checked);
            this.hidePopup(popup);
            if (analyticsCheckbox.checked) this.initAnalytics();
        });
    }

    savePreferences(analytics, marketing) {
        localStorage.setItem('cookiesAccepted', 'true');
        localStorage.setItem('analyticsCookies', analytics);
        localStorage.setItem('marketingCookies', marketing);
    }

    hidePopup(popup) {
        popup.classList.remove('active');
        setTimeout(() => popup.style.display = 'none', 500);
    }

    addCookieStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .cookies-popup {
                position: fixed;
                bottom: 20px;
                left: 20px;
                right: 20px;
                max-width: 400px;
                background: var(--dark-card);
                border-radius: 15px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                border: 1px solid rgba(255, 255, 255, 0.1);
                z-index: 9998;
                display: none;
                animation: slideUp 0.5s ease;
            }
            
            .cookies-popup.active { display: block; }
            .cookies-content { padding: 1.5rem; }
            .cookies-header { margin-bottom: 1rem; }
            .cookies-body { margin-bottom: 1.5rem; }
            .cookies-settings { margin-top: 1rem; display: none; }
            .cookies-settings.show { display: block; animation: fadeIn 0.3s ease; }
            .cookie-option { margin-bottom: 1rem; padding: 0.75rem; background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
            .cookies-footer { display: flex; gap: 0.75rem; flex-wrap: wrap; }
            
            @keyframes slideUp { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: translateY(0); } }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            
            .light-mode .cookies-popup { background: var(--light-card); border-color: rgba(0, 0, 0, 0.1); }
            .light-mode .cookie-option { background: rgba(0, 0, 0, 0.05); }
            
            @media (max-width: 576px) {
                .cookies-popup { left: 10px; right: 10px; bottom: 10px; }
                .cookies-footer { flex-direction: column; }
                .cookies-footer .btn { width: 100%; }
            }
        `;
        document.head.appendChild(style);
    }

    initAnalytics() {
        console.log('Analytics initialized');
        // Add your analytics code here
    }
}