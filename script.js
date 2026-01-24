// Initialize EmailJS
function initEmailJS() {
    emailjs.init("YOUR_PUBLIC_KEY"); // You'll get this from EmailJS
}

// Mobile Menu Toggle
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Create hamburger menu button for mobile
function createMobileMenu() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    hamburger.addEventListener('click', toggleMobileMenu);
    navbar.appendChild(hamburger);
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    document.querySelector('.hamburger').classList.toggle('active');
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const hamburger = document.querySelector('.hamburger');
        if (hamburger) hamburger.classList.remove('active');
    });
});

// Smooth scrolling for anchor links on the same page
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Active link highlight based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'home.html')) {
            link.classList.add('active');
        }
    });
});

// CTA Button - Book Appointment
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        openBookingModal();
    });
}

// Booking Modal Functionality
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBookingModal();
    }
});

// Form Validation
function validateBookingForm(form) {
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const service = form.service.value;

    // Reset error messages
    document.querySelectorAll('.error-message').forEach(msg => msg.remove());

    let isValid = true;

    if (name === '') {
        showError(form.name, 'Name is required');
        isValid = false;
    } else if (name.length < 2) {
        showError(form.name, 'Name must be at least 2 characters');
        isValid = false;
    }

    if (email === '') {
        showError(form.email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(form.email, 'Please enter a valid email');
        isValid = false;
    }

    if (phone === '') {
        showError(form.phone, 'Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showError(form.phone, 'Please enter a valid phone number');
        isValid = false;
    }

    if (date === '') {
        showError(form.date, 'Date is required');
        isValid = false;
    }

    if (service === '') {
        showError(form.service, 'Please select a service');
        isValid = false;
    }

    return isValid;
}

function showError(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    input.parentElement.appendChild(errorDiv);
    input.classList.add('input-error');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Send booking confirmation email
function sendBookingEmail(form) {
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const serviceMap = {
        'haircut': 'Haircut & Styling - $45',
        'coloring': 'Hair Coloring - $75',
        'treatment': 'Hair Treatment - $60',
        'package': 'Full Package - $150'
    };

    const templateParams = {
        to_email: form.email.value,
        customer_name: form.name.value,
        service: serviceMap[form.service.value] || form.service.value,
        appointment_date: form.date.value,
        appointment_time: form.time.value || 'Not specified',
        phone: form.phone.value,
        notes: form.notes.value || 'None',
        salon_phone: '(555) 123-4567',
        salon_email: 'info@premiersalon.com'
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            alert('Booking confirmed! A confirmation email has been sent to ' + form.email.value);
            form.reset();
            closeBookingModal();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Book Appointment';
        }, function(error) {
            console.log('FAILED...', error);
            alert('Booking submitted, but email could not be sent. Please check your email address.');
            form.reset();
            closeBookingModal();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Book Appointment';
        });
}

// Gallery Lightbox
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.querySelector('.lightbox-content');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (lightbox && lightboxContent && galleryItems[index]) {
        const img = galleryItems[index].querySelector('img');
        if (img) {
            lightboxContent.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close lightbox when clicking outside
window.addEventListener('click', function(event) {
    const lightbox = document.getElementById('lightbox');
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Scroll animations - fade in elements as they come into view
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .service-card, .gallery-item').forEach(el => {
        el.classList.add('fade-in-element');
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initEmailJS();
    createMobileMenu();
    initGalleryLightbox();
    initScrollAnimations();

    // Booking form submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateBookingForm(this)) {
                sendBookingEmail(this);
            }
        });
    }

    // Close modal buttons
    const closeModalBtn = document.querySelector('.close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeBookingModal);
    }

    const closeLightboxBtn = document.querySelector('.close-lightbox');
    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener('click', closeLightbox);
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
});

// Prevent form inputs from showing error message on new input
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('form-input')) {
        e.target.classList.remove('input-error');
        const errorMsg = e.target.parentElement.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
    }
});
