
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Fade-in animation on scroll
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // For parallax effect
            if (entry.target.classList.contains('parallax-element')) {
                entry.target.style.transform = 'translateY(0)';
            }
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeInOnScroll.observe(el));

// Parallax effect
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-element');

    parallaxElements.forEach(el => {
        const rate = el.getAttribute('data-rate') || 0.5;
        const offset = el.offsetTop;
        if (scrolled > offset - window.innerHeight && scrolled < offset + el.offsetHeight) {
            el.style.transform = `translateY(${(scrolled - offset) * rate}px)`;
        }
    });
});

// Counter animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            const count = +entry.target.innerText;
            const increment = target / speed;

            if (count < target) {
                entry.target.innerText = Math.ceil(count + increment);
                setTimeout(() => {
                    animateCounters.observe(entry.target);
                }, 1);
            } else {
                entry.target.innerText = target;
            }
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    animateCounters.observe(counter);
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('i');

        // Toggle current FAQ
        answer.classList.toggle('open');
        icon.style.transform = answer.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0deg)';

        // Close other FAQs
        document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
            if (otherAnswer !== answer && otherAnswer.classList.contains('open')) {
                otherAnswer.classList.remove('open');
                otherAnswer.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
            }
        });
    });
});

// Form submission
document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;

    // Simple validation
    if (!email.includes('@') || !email.includes('.')) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate form submission
    this.innerHTML = `
                <div class="text-center text-white">
                    <i class="fas fa-check-circle fa-3x mb-3" style="color: #06d6a0;"></i>
                    <h4>Success!</h4>
                    <p>Check your email (${email}) to activate your free trial.</p>
                </div>
            `;

    // Confetti effect
    createConfetti();
});

// Confetti effect
function createConfetti() {
    const colors = ['#4361ee', '#3a0ca3', '#4cc9f0', '#06d6a0', '#ffd166'];
    const container = document.querySelector('.cta-section');

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-20px';
        confetti.style.opacity = '0.8';
        confetti.style.zIndex = '9999';

        container.appendChild(confetti);

        // Animation
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });

        // Remove confetti after animation
        animation.onfinish = () => confetti.remove();
    }
}

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function () {
    // Trigger initial fade-in for elements in viewport
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });
});
