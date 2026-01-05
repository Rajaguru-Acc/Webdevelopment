// Portfolio JavaScript

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const toggleBtn = document.querySelector('.mobile-menu-toggle');

    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);

    navMenu.classList.toggle('active');
    toggleBtn.classList.toggle('active');
}

// Smooth scrolling for navigation links
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize navigation
function initNavigation() {
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const navMenu = document.querySelector('.nav-menu');
            const toggleBtn = document.querySelector('.mobile-menu-toggle');

            if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target) && navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const navMenu = document.querySelector('.nav-menu');
                const toggleBtn = document.querySelector('.mobile-menu-toggle');

                if (navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    }

    // Smooth scrolling for nav links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target);

            // Close mobile menu after clicking
            const navMenu = document.querySelector('.nav-menu');
            const toggleBtn = document.querySelector('.mobile-menu-toggle');
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });

        // Keyboard navigation
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name').trim();
            const email = formData.get('email').trim();
            const subject = formData.get('subject').trim();
            const message = formData.get('message').trim();

            // Clear previous error messages
            clearFormErrors();

            // Validation
            let isValid = true;
            const errors = [];

            if (!name) {
                showFieldError('name', 'Full name is required');
                isValid = false;
                errors.push('Full name is required');
            }

            if (!email) {
                showFieldError('email', 'Email address is required');
                isValid = false;
                errors.push('Email address is required');
            } else if (!isValidEmail(email)) {
                showFieldError('email', 'Please enter a valid email address');
                isValid = false;
                errors.push('Please enter a valid email address');
            }

            if (!subject) {
                showFieldError('subject', 'Subject is required');
                isValid = false;
                errors.push('Subject is required');
            }

            if (!message) {
                showFieldError('message', 'Message is required');
                isValid = false;
                errors.push('Message is required');
            }

            if (!isValid) {
                // Announce errors to screen readers
                announceToScreenReader('Form submission failed. ' + errors.join('. '));
                return;
            }

            // Simulate form submission (in a real app, this would send to a server)
            announceToScreenReader('Sending message...');
            showMessage('Thank you for your message! I\'ll get back to you soon.', 'success');

            // Reset form
            this.reset();

            // Focus first field for better UX
            document.getElementById('name').focus();
        });

        // Real-time validation feedback
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                clearFieldError(this.id);
            });
        });
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Field validation
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;

    clearFieldError(field.id);

    switch(fieldName) {
        case 'name':
            if (!value) {
                showFieldError('name', 'Full name is required');
            }
            break;
        case 'email':
            if (!value) {
                showFieldError('email', 'Email address is required');
            } else if (!isValidEmail(value)) {
                showFieldError('email', 'Please enter a valid email address');
            }
            break;
        case 'subject':
            if (!value) {
                showFieldError('subject', 'Subject is required');
            }
            break;
        case 'message':
            if (!value) {
                showFieldError('message', 'Message is required');
            }
            break;
    }
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');

    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', fieldId + '-error');

    let errorElement = document.getElementById(fieldId + '-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = fieldId + '-error';
        errorElement.className = 'field-error';
        errorElement.setAttribute('role', 'alert');
        formGroup.appendChild(errorElement);
    }

    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// Clear field error
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');

    if (field) {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
    }

    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Clear all form errors
function clearFormErrors() {
    const errorElements = document.querySelectorAll('.field-error');
    errorElements.forEach(element => element.style.display = 'none');

    const invalidFields = document.querySelectorAll('[aria-invalid="true"]');
    invalidFields.forEach(field => {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
    });
}

// Announce to screen readers
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.style.width = '1px';
    announcement.style.height = '1px';
    announcement.style.overflow = 'hidden';

    document.body.appendChild(announcement);
    announcement.textContent = message;

    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Message display function
function showMessage(message, type = 'success') {
    // Remove any existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create new message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Add to page
    document.body.appendChild(messageDiv);

    // Show message
    setTimeout(() => messageDiv.classList.add('show'), 100);

    // Hide message after 5 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Typing animation for hero text
function initTypingAnimation() {
    const heroText = document.querySelector('.hero h2');
    if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        heroText.classList.add('typing');

        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                heroText.classList.remove('typing');
                heroText.classList.add('typing-done');
            }
        }, 100);
    }
}

// Project card hover effects and keyboard navigation
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        // Mouse interactions
        card.addEventListener('mouseenter', function() {
            this.style.webkitTransform = 'translateY(-10px) scale(1.02)';
            this.style.mozTransform = 'translateY(-10px) scale(1.02)';
            this.style.msTransform = 'translateY(-10px) scale(1.02)';
            this.style.oTransform = 'translateY(-10px) scale(1.02)';
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.webkitTransform = 'translateY(0) scale(1)';
            this.style.mozTransform = 'translateY(0) scale(1)';
            this.style.msTransform = 'translateY(0) scale(1)';
            this.style.oTransform = 'translateY(0) scale(1)';
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Keyboard navigation
        card.addEventListener('focusin', function() {
            this.style.webkitTransform = 'translateY(-5px) scale(1.01)';
            this.style.mozTransform = 'translateY(-5px) scale(1.01)';
            this.style.msTransform = 'translateY(-5px) scale(1.01)';
            this.style.oTransform = 'translateY(-5px) scale(1.01)';
            this.style.transform = 'translateY(-5px) scale(1.01)';
            this.style.webkitBoxShadow = '0 10px 25px rgba(0,0,0,0.15)';
            this.style.mozBoxShadow = '0 10px 25px rgba(0,0,0,0.15)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });

        card.addEventListener('focusout', function() {
            this.style.webkitTransform = 'translateY(0) scale(1)';
            this.style.mozTransform = 'translateY(0) scale(1)';
            this.style.msTransform = 'translateY(0) scale(1)';
            this.style.oTransform = 'translateY(0) scale(1)';
            this.style.transform = 'translateY(0) scale(1)';
            this.style.webkitBoxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            this.style.mozBoxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });

        // Make card focusable for keyboard users
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'article');

        // Handle Enter/Space on cards
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const firstLink = this.querySelector('.project-links a');
                if (firstLink) {
                    firstLink.focus();
                }
            }
        });
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initContactForm();
    initScrollAnimations();
    initTypingAnimation();
    initProjectCards();
});

// Add CSS for animations and messages
const style = document.createElement('style');
style.textContent = `
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        background: white;
        padding: 20px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .mobile-menu-toggle.active span:nth-child(1) {
        -webkit-transform: rotate(45deg) translate(5px, 5px);
        -moz-transform: rotate(45deg) translate(5px, 5px);
        -ms-transform: rotate(45deg) translate(5px, 5px);
        -o-transform: rotate(45deg) translate(5px, 5px);
        transform: rotate(45deg) translate(5px, 5px);
    }

    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }

    .mobile-menu-toggle.active span:nth-child(3) {
        -webkit-transform: rotate(-45deg) translate(7px, -6px);
        -moz-transform: rotate(-45deg) translate(7px, -6px);
        -ms-transform: rotate(-45deg) translate(7px, -6px);
        -o-transform: rotate(-45deg) translate(7px, -6px);
        transform: rotate(-45deg) translate(7px, -6px);
    }

    .message {
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        -webkit-transform: translateX(100%);
        -moz-transform: translateX(100%);
        -ms-transform: translateX(100%);
        -o-transform: translateX(100%);
        transform: translateX(100%);
        -webkit-transition: -webkit-transform 0.3s ease;
        -moz-transition: -moz-transform 0.3s ease;
        -ms-transition: -ms-transform 0.3s ease;
        -o-transition: -o-transform 0.3s ease;
        transition: transform 0.3s ease;
        max-width: 300px;
    }

    .message.show {
        -webkit-transform: translateX(0);
        -moz-transform: translateX(0);
        -ms-transform: translateX(0);
        -o-transform: translateX(0);
        transform: translateX(0);
    }

    .message.success {
        background-color: #27ae60;
    }

    .message.error {
        background-color: #e74c3c;
    }

    .animate-in {
        -webkit-animation: fadeInUp 0.6s ease forwards;
        -moz-animation: fadeInUp 0.6s ease forwards;
        -ms-animation: fadeInUp 0.6s ease forwards;
        -o-animation: fadeInUp 0.6s ease forwards;
        animation: fadeInUp 0.6s ease forwards;
    }

    @-webkit-keyframes fadeInUp {
        from {
            opacity: 0;
            -webkit-transform: translateY(30px);
            -moz-transform: translateY(30px);
            -ms-transform: translateY(30px);
            -o-transform: translateY(30px);
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            -webkit-transform: translateY(0);
            -moz-transform: translateY(0);
            -ms-transform: translateY(0);
            -o-transform: translateY(0);
            transform: translateY(0);
        }
    }

    @-moz-keyframes fadeInUp {
        from {
            opacity: 0;
            -webkit-transform: translateY(30px);
            -moz-transform: translateY(30px);
            -ms-transform: translateY(30px);
            -o-transform: translateY(30px);
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            -webkit-transform: translateY(0);
            -moz-transform: translateY(0);
            -ms-transform: translateY(0);
            -o-transform: translateY(0);
            transform: translateY(0);
        }
    }

    @-ms-keyframes fadeInUp {
        from {
            opacity: 0;
            -webkit-transform: translateY(30px);
            -moz-transform: translateY(30px);
            -ms-transform: translateY(30px);
            -o-transform: translateY(30px);
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            -webkit-transform: translateY(0);
            -moz-transform: translateY(0);
            -ms-transform: translateY(0);
            -o-transform: translateY(0);
            transform: translateY(0);
        }
    }

    @-o-keyframes fadeInUp {
        from {
            opacity: 0;
            -webkit-transform: translateY(30px);
            -moz-transform: translateY(30px);
            -ms-transform: translateY(30px);
            -o-transform: translateY(30px);
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            -webkit-transform: translateY(0);
            -moz-transform: translateY(0);
            -ms-transform: translateY(0);
            -o-transform: translateY(0);
            transform: translateY(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            -webkit-transform: translateY(30px);
            -moz-transform: translateY(30px);
            -ms-transform: translateY(30px);
            -o-transform: translateY(30px);
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            -webkit-transform: translateY(0);
            -moz-transform: translateY(0);
            -ms-transform: translateY(0);
            -o-transform: translateY(0);
            transform: translateY(0);
        }
    }

    .typing::after {
        content: '|';
        -webkit-animation: blink 1s infinite;
        -moz-animation: blink 1s infinite;
        -ms-animation: blink 1s infinite;
        -o-animation: blink 1s infinite;
        animation: blink 1s infinite;
    }

    .typing-done::after {
        content: '';
    }

    @-webkit-keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    @-moz-keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    @-ms-keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    @-o-keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    @media (min-width: 769px) {
        .nav-menu {
            display: flex !important;
        }
        .mobile-menu-toggle {
            display: none !important;
        }
    }
`;
document.head.appendChild(style);