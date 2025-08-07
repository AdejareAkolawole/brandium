// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// GSAP Animations for scroll-triggered effects
gsap.from('.navbar', { y: -100, duration: 1, ease: 'power2.out' });
gsap.from('.service-card', { 
    y: 100, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.2, 
    scrollTrigger: { trigger: '#services', start: 'top 80%' }
});
gsap.from('.portfolio-card', { 
    scale: 0.8, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.2, 
    scrollTrigger: { trigger: '#portfolio', start: 'top 80%' }
});
gsap.from('.testimonial-card', { 
    x: 100, 
    opacity: 0, 
    duration: 1, 
    scrollTrigger: { trigger: '#testimonials', start: 'top 80%' }
});
gsap.from('.pricing-card', { 
    y: 100, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.2, 
    scrollTrigger: { trigger: '#pricing', start: 'top 80%' }
});
gsap.from('.client-logo', { 
    scale: 0, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.2, 
    scrollTrigger: { trigger: '#clients', start: 'top 80%' }
});
gsap.from('.timeline-item', { 
    x: -100, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.3, 
    scrollTrigger: { trigger: '#timeline', start: 'top 80%' }
});
gsap.from('.social-card', { 
    y: 100, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.2, 
    scrollTrigger: { trigger: '#social-feed', start: 'top 80%' }
});

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-hero-title');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.service-card, .pricing-card, .portfolio-card, .testimonial-card').forEach(card => {
    observer.observe(card);
});

// Particle effect for hero, CTA, and footer sections
function createParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    const particles = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 3,
            speedY: (Math.random() - 0.5) * 3,
            opacity: Math.random() * 0.5 + 0.3
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    });

    animate();
}

createParticles('particle-canvas');
createParticles('cta-particle-canvas');
createParticles('footer-canvas');

// Parallax effect for sections
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg');
    const cta = document.querySelector('.cta-section');
    const scrollPosition = window.pageYOffset;
    hero.style.backgroundPositionY = `${scrollPosition * 0.8}px`;
    cta.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
});

// Stats Counter Animation
document.querySelectorAll('.counter').forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const speed = 2000; // Animation duration in ms
        const increment = target / (speed / 16);

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount, 16);
        } else {
            counter.innerText = target;
        }
    };

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            updateCount();
            observer.unobserve(counter);
        }
    }, { threshold: 0.5 });

    observer.observe(counter);
});

// Portfolio Filter
document.querySelectorAll('.portfolio-filter').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.portfolio-filter').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.textContent;
        document.querySelectorAll('.portfolio-card').forEach(card => {
            if (category === 'All' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
                gsap.fromTo(card, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 });
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Testimonial Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-card');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('hidden', i !== index);
        if (i === index) {
            gsap.fromTo(slide, { opacity: 0, x: 100 }, { opacity: 1, x: 0, duration: 0.5 });
        }
    });
}

document.querySelector('.slider-next').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
});

document.querySelector('.slider-prev').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
});

// Auto-rotate testimonials
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}, 5000);

// 3D Tilt Effect (using Three.js for simplicity)
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${y * -20}deg) rotateY(${x * 20}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Contact Form Submission (Client-side placeholder)
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! We’ll get back to you soon.');
    e.target.reset();
});

// Newsletter Form Submission (Client-side placeholder)
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Subscribed! Stay tuned for updates.');
    e.target.reset();
});