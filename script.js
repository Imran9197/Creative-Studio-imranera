document.addEventListener('DOMContentLoaded', function() {
    emailjs.init("W37E2mibfinTElVGJ");

    // ------------------- AOS Animation -------------------
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic',
        delay: 100
    });

    // ------------------- Back to Top & Navbar Scroll -------------------
    const backToTop = document.querySelector('.back-to-top');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // ------------------- Smooth Scroll -------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ------------------- Navbar Toggle -------------------
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            });
        });
    }

    // ------------------- Stats Counter Animation -------------------
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    let statsAnimated = false;

    const animateCounter = (element) => {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString() + '+';
            }
        };

        updateCounter();
    };

    const checkStatsVisibility = () => {
        const statsSection = document.querySelector('.about-stats');
        if (!statsAnimated && statsSection) {
            const rect = statsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                statsAnimated = true;
                statNumbers.forEach(num => animateCounter(num));
            }
        }
    };

    window.addEventListener('scroll', checkStatsVisibility);
    checkStatsVisibility();

    // ------------------- Contact Form Submission -------------------
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const submitBtn = document.getElementById('submitBtn');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Prepare template parameters
            const templateParams = {
                from_name: document.getElementById('name').value,
                from_email: document.getElementById('email').value,
                phone: document.getElementById('phone').value || 'Not provided',
                subject: document.getElementById('subject').value,
                service: document.getElementById('service').value || 'Not specified',
                message: document.getElementById('message').value
            };

            try {
                // Send email using EmailJS
                const response = await emailjs.send('service_hix88cj', 'template_p0a8xpa', templateParams);
                console.log('Email sent successfully:', response);
                
                showFormMessage('success', 'Thank you! Your message has been sent successfully. We will get back to you within 24 hours.');
                contactForm.reset();
                
            } catch (error) {
                console.error('EmailJS Error:', error);
                
                // Show error message
                showFormMessage('error', 'Sorry, there was an error sending your message. Please try again or email us directly at officialimran301@gmail.com');
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }

    function showFormMessage(type, message) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 6000);
    }

    // ------------------- Newsletter Form -------------------
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (!email) {
                alert('Please enter a valid email.');
                return;
            }

            const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
            if (!subscribers.includes(email)) {
                subscribers.push(email);
                localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
                alert('Thank you for subscribing!');
            } else {
                alert('You are already subscribed!');
            }

            emailInput.value = '';
        });
    }

    // ------------------- Parallax Effect for Orbs -------------------
    const orbs = document.querySelectorAll('.gradient-orb');
    
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 20;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // ------------------- Card Hover Effects -------------------
    const glassCards = document.querySelectorAll('.glass-card');
    
    glassCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });

    // ------------------- Form Input Focus Effects -------------------
    const glassInputs = document.querySelectorAll('.glass-input');
    
    glassInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });

    // ------------------- Loading Animation on Page Load -------------------
    document.body.classList.add('loaded');
    
    window.addEventListener('load', () => {
        document.body.classList.add('page-loaded');
        
        setTimeout(() => {
            AOS.refresh();
        }, 100);
    });

    // ------------------- Lazy Loading Images -------------------
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // ------------------- Debounce for Performance -------------------
    function debounce(func, wait = 10, immediate = true) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    // ------------------- Scroll Progress Indicator -------------------
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    document.body.appendChild(progressBar);

    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            z-index: 9999;
            background: transparent;
        }
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, var(--accent), var(--accent-glow));
            width: 0%;
            transition: width 0.1s ease-out;
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', debounce(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        document.querySelector('.scroll-progress-bar').style.width = scrollPercent + '%';
    }));

    // ------------------- Console Branding -------------------
    console.log('%c Portfolio Website - Dark Blue Theme ', 'background: linear-gradient(135deg, #1e3a5f, #2563eb); color: white; padding: 10px 20px; font-size: 16px; border-radius: 5px;');
    console.log('%c EmailJS Configured Successfully ', 'color: #22c55e; font-size: 12px;');
});

console.log('%c Portfolio Website - Imran Era ', 'background: #8A2BE2; color: white; padding: 10px; font-size: 20px;');
