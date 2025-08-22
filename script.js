
// Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Simulate form submission
    alert('Thank you for your message! I will get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .stat');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Typing animation for hero text
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        typeWriter(heroTitle, originalText, 80);
    }
});
    
    if (contactLink && linkName) {
        const socialLinks = document.getElementById('social-links');
        const linkElement = document.createElement('a');
        linkElement.href = contactLink;
        linkElement.target = '_blank';
        linkElement.rel = 'noopener noreferrer';
        linkElement.innerHTML = `<i class="fas fa-external-link-alt"></i> ${linkName}`;
        linkElement.style.textDecoration = 'none';
        linkElement.style.padding = '0.5rem 1rem';
        linkElement.style.background = 'var(--primary-color)';
        linkElement.style.color = 'white';
        linkElement.style.borderRadius = '25px';
        linkElement.style.transition = 'var(--transition)';
        
        linkElement.addEventListener('mouseenter', () => {
            linkElement.style.background = 'var(--secondary-color)';
            linkElement.style.transform = 'translateY(-2px)';
        });
        
        linkElement.addEventListener('mouseleave', () => {
            linkElement.style.background = 'var(--primary-color)';
            linkElement.style.transform = 'translateY(0)';
        });
        
        socialLinks.appendChild(linkElement);
        
        // Store in localStorage for persistence
        const savedLinks = JSON.parse(localStorage.getItem('contactLinks') || '[]');
        savedLinks.push({ name: linkName, url: contactLink });
        localStorage.setItem('contactLinks', JSON.stringify(savedLinks));
    }


// Load saved contact links
function loadContactLinks() {
    const savedLinks = JSON.parse(localStorage.getItem('contactLinks') || '[]');
    const socialLinks = document.getElementById('social-links');
    
    savedLinks.forEach(link => {
        const linkElement = document.createElement('a');
        linkElement.href = link.url;
        linkElement.target = '_blank';
        linkElement.rel = 'noopener noreferrer';
        linkElement.innerHTML = `<i class="fas fa-external-link-alt"></i> ${link.name}`;
        linkElement.style.textDecoration = 'none';
        linkElement.style.padding = '0.5rem 1rem';
        linkElement.style.background = 'var(--primary-color)';
        linkElement.style.color = 'white';
        linkElement.style.borderRadius = '25px';
        linkElement.style.transition = 'var(--transition)';
        linkElement.style.marginRight = '1rem';
        
        linkElement.addEventListener('mouseenter', () => {
            linkElement.style.background = 'var(--secondary-color)';
            linkElement.style.transform = 'translateY(-2px)';
        });
        
        linkElement.addEventListener('mouseleave', () => {
            linkElement.style.background = 'var(--primary-color)';
            linkElement.style.transform = 'translateY(0)';
        });
        
        socialLinks.appendChild(linkElement);
    });
}

// Add button to add contact links
document.addEventListener('DOMContentLoaded', () => {
    loadContactLinks();
    
    // Add a button to the contact section for adding links
    const contactInfo = document.querySelector('.contact-info');
    const addLinkButton = document.createElement('button');
    addLinkButton.innerHTML = '<i class="fas fa-plus"></i> Add Contact Link';
    addLinkButton.className = 'btn btn-primary';
    addLinkButton.style.marginTop = '1rem';
    addLinkButton.addEventListener('click', addContactLink);
    contactInfo.appendChild(addLinkButton);
});

// Skills animation on hover
document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05) rotateY(5deg)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) rotateY(0deg)';
        });
    });
});

// Particle background effect for hero section
function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(255, 255, 255, 0.3)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
        hero.appendChild(particle);
    }
}

// Add CSS animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
    }
`;
document.head.appendChild(style);

// Initialize particles
document.addEventListener('DOMContentLoaded', createParticles);
