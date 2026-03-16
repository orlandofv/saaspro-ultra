// Form Manager Module
class FormManager {
    constructor() {
        this.init();
    }

    init() {
        this.initFormValidation();
        this.initNewsletterForm();
    }

    initFormValidation() {
        const forms = document.querySelectorAll('.needs-validation');
        Array.from(forms).forEach(form => {
            form.addEventListener('submit', event => {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });
    }

    initNewsletterForm() {
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = newsletterForm.querySelector('input[type="email"]').value;
                alert('Thank you for subscribing! You will receive our newsletter soon.');
                newsletterForm.reset();
            });
        }
    }
}