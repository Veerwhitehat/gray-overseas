document.addEventListener('DOMContentLoaded', () => {
    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Testimonials carousel
    const testimonials = document.querySelectorAll('.testimonial-item');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active');
            if (i === index) {
                testimonial.classList.add('active');
            }
        });
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }

    if (testimonials.length > 0) {
        setInterval(nextTestimonial, 5000); // Change testimonial every 5 seconds
    }

    // Contact form subject pre-fill
    const contactSubject = document.getElementById('contact-subject');
    const inquireButtons = document.querySelectorAll('.product-card .btn');
    const ctaQuoteButton = document.getElementById('cta-quote-btn');
    const navQuoteButton = document.querySelector('.cta-button');

    inquireButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            contactSubject.value = `Inquiry about ${productName}`;
        });
    });

    if (ctaQuoteButton) {
        ctaQuoteButton.addEventListener('click', () => {
            contactSubject.value = 'Request for Quote';
        });
    }
    if (navQuoteButton) {
        navQuoteButton.addEventListener('click', () => {
            contactSubject.value = 'Request for Quote';
        });
    }
});
