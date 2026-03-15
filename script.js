/* ============================================
   BANJARA MULTI CUISINE RESTAURANT
   Interactive Website Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Preloader ----------
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });
    // Fallback: hide preloader after 3s even if load event doesn't fire
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // ---------- Navbar Scroll Effect ----------
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Toggle scrolled class
        navbar.classList.toggle('scrolled', scrollY > 50);

        // Back to top button
        const backToTop = document.getElementById('backToTop');
        backToTop.classList.toggle('visible', scrollY > 400);

        // Active nav link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ---------- Mobile Navigation ----------
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
    });

    // Close mobile nav on link click
    navLinksContainer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('open');
        });
    });

    // ---------- Back to Top ----------
    document.getElementById('backToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- Scroll Reveal Animation ----------
    const revealElements = document.querySelectorAll(
        '.about-grid, .about-feature, .menu-card, .service-card, .why-feature, .counter-card, .testimonial-card, .contact-card, .reservation-grid, .menu-filters, .menu-cta, .social-links, .map-container'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- Counter Animation ----------
    const counters = document.querySelectorAll('.counter-number[data-target]');
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.3 });

    const countersSection = document.querySelector('.why-us-counters');
    if (countersSection) {
        counterObserver.observe(countersSection);
    }

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                    // Add "+" suffix for large numbers
                    if (target > 100) {
                        counter.textContent = target.toLocaleString() + '+';
                    } else {
                        counter.textContent = target + '+';
                    }
                } else {
                    counter.textContent = Math.floor(current).toLocaleString();
                }
            }, 16);
        });
    }

    // ---------- Menu Filter ----------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeUp 0.5s forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ---------- Testimonials Carousel ----------
    const track = document.getElementById('testimonialTrack');
    const cards = track.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');

    let currentSlide = 0;
    let slidesPerView = window.innerWidth >= 768 ? 2 : 1;
    let totalSlides = Math.ceil(cards.length / slidesPerView);

    function createDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth + 24; // including gap
        const offset = currentSlide * cardWidth * slidesPerView;
        track.style.transform = `translateX(-${offset}px)`;

        // Update dots
        document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function goToSlide(index) {
        currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
        updateCarousel();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    createDots();

    // Auto-advance carousel
    let carouselInterval = setInterval(nextSlide, 5000);

    // Pause on hover
    const carousel = document.getElementById('testimonialsCarousel');
    carousel.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    carousel.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(nextSlide, 5000);
    });

    // Recalculate on resize
    window.addEventListener('resize', () => {
        const newSlidesPerView = window.innerWidth >= 768 ? 2 : 1;
        if (newSlidesPerView !== slidesPerView) {
            slidesPerView = newSlidesPerView;
            totalSlides = Math.ceil(cards.length / slidesPerView);
            currentSlide = 0;
            createDots();
            updateCarousel();
        }
    });

    // ---------- Reservation Form ----------
    const reservationForm = document.getElementById('reservationForm');
    const dateInput = document.getElementById('date');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(reservationForm);
        const data = Object.fromEntries(formData);

        // Show success message
        const btn = reservationForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Reservation Confirmed!';
        btn.style.background = '#4caf50';
        btn.style.borderColor = '#4caf50';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.style.borderColor = '';
            btn.disabled = false;
            reservationForm.reset();
        }, 3000);
    });

    // ---------- Live Chat ----------
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('open');
    });

    function addMessage(text, type) {
        const msg = document.createElement('div');
        msg.classList.add('chat-message', type);
        msg.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotResponse(input) {
        const lowerInput = input.toLowerCase();

        if (lowerInput.includes('menu') || lowerInput.includes('dish') || lowerInput.includes('food')) {
            return 'Our signature dishes include Mutton Biryani, Chicken Tikka Masala, Murgh Tangdi Kabab, and our famous Banjara Special Chicken Reshmi Kebab Roll! You can browse our full menu in the Menu section above.';
        }
        if (lowerInput.includes('reserv') || lowerInput.includes('book') || lowerInput.includes('table')) {
            return 'You can reserve a table using our booking form above, or call us directly at 083358 46553. We recommend booking in advance for weekends!';
        }
        if (lowerInput.includes('hour') || lowerInput.includes('time') || lowerInput.includes('open') || lowerInput.includes('close')) {
            return 'We are open every day from 11:00 AM to 11:00 PM. Happy Hour specials run from 3:00 PM to 6:00 PM!';
        }
        if (lowerInput.includes('locat') || lowerInput.includes('address') || lowerInput.includes('where') || lowerInput.includes('direction')) {
            return 'We are located at 15, Free School St, near Dharmatala, New Market Area, Kolkata, West Bengal 700016. You can find us on the map in our Contact section!';
        }
        if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('budget') || lowerInput.includes('cheap')) {
            return 'We offer premium dining at budget-friendly prices! Our dishes range from ₹150 to ₹420. We also have special Happy Hour deals for even better value.';
        }
        if (lowerInput.includes('veg')) {
            return 'Yes! We have a wonderful selection of vegetarian dishes including Taka Tak Paneer, Puri Bhaji, Paneer Tikka, and many more. Our chefs craft each dish with care!';
        }
        if (lowerInput.includes('deliver') || lowerInput.includes('order') || lowerInput.includes('swiggy') || lowerInput.includes('zomato')) {
            return 'Yes, we deliver! You can order through Swiggy and Zomato. Just search for "Banjara Multi Cuisine Restaurant" on either platform.';
        }
        if (lowerInput.includes('private') || lowerInput.includes('party') || lowerInput.includes('event') || lowerInput.includes('birthday') || lowerInput.includes('anniversary')) {
            return 'We have a beautiful private dining room perfect for birthdays, anniversaries, and corporate events. Call us at 083358 46553 to book your special event!';
        }
        if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
            return 'Hello! Welcome to Banjara Multi Cuisine Restaurant. How can I help you today? Feel free to ask about our menu, reservations, or anything else!';
        }
        if (lowerInput.includes('thank')) {
            return "You're welcome! We look forward to serving you at Banjara. Have a wonderful day!";
        }
        return "Thank you for your message! For immediate assistance, please call us at 083358 46553 or visit our restaurant at Free School Street, Dharmatala. You can also browse our website sections above for more information.";
    }

    function handleChatSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        chatInput.value = '';

        // Simulate typing delay
        setTimeout(() => {
            addMessage(getBotResponse(text), 'bot');
        }, 600);
    }

    chatSend.addEventListener('click', handleChatSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChatSend();
    });

    // ---------- Hero Particles ----------
    const particlesContainer = document.getElementById('heroParticles');
    function createParticle() {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 2;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(200, 146, 42, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particle-float ${Math.random() * 6 + 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 4}s;
        `;
        particlesContainer.appendChild(particle);
    }

    // Create particles
    for (let i = 0; i < 30; i++) {
        createParticle();
    }

    // Add particle animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particle-float {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
            25% { transform: translate(${Math.random() * 30 - 15}px, -${Math.random() * 40 + 20}px) scale(1.2); opacity: 1; }
            50% { transform: translate(${Math.random() * 60 - 30}px, -${Math.random() * 60 + 30}px) scale(0.8); opacity: 0.3; }
            75% { transform: translate(${Math.random() * 30 - 15}px, -${Math.random() * 40 + 10}px) scale(1.1); opacity: 0.7; }
        }
    `;
    document.head.appendChild(style);

    // ---------- Smooth Scroll for Nav Links ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---------- Order Now Buttons ----------
    document.querySelectorAll('.btn-order').forEach(btn => {
        btn.addEventListener('click', () => {
            const cardTitle = btn.closest('.menu-card').querySelector('h3').textContent;
            const originalText = btn.textContent;
            btn.textContent = 'Added!';
            btn.style.background = '#4caf50';
            btn.style.color = '#fff';
            btn.style.borderColor = '#4caf50';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 1500);
        });
    });
});
