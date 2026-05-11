// ==================== Theme Toggle ====================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ==================== Custom Cursor ====================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX - 13 + 'px';
            cursorFollower.style.top = e.clientY - 13 + 'px';
        }, 50);
    });

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .skill-card, .project-card, .contact-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
            cursorFollower.style.borderColor = 'var(--accent)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
            cursorFollower.style.borderColor = 'var(--accent-light)';
        });
    });
}

// ==================== Navigation ====================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== Stats Counter Animation ====================
const statNumbers = document.querySelectorAll('.stat-number');

const animateStats = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };
        
        updateCounter();
    });
};

// ==================== Reveal on Scroll ====================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate stats when they come into view
            if (entry.target.querySelector('.stat-number')) {
                animateStats();
            }
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ==================== Skills Grid ====================
const skills = [
    { icon: 'fab fa-react', name: 'React.js' },
    { icon: 'fab fa-js', name: 'JavaScript' },
    { icon: 'fab fa-html5', name: 'HTML5' },
    { icon: 'fab fa-css3-alt', name: 'CSS3' },
    { icon: 'fab fa-figma', name: 'Figma' },
    { icon: 'fab fa-git-alt', name: 'Git' },
];

const skillsGrid = document.getElementById('skillsGrid');

skills.forEach(skill => {
    const skillCard = document.createElement('div');
    skillCard.className = 'skill-card reveal';
    skillCard.innerHTML = `
        <div class="skill-icon"><i class="${skill.icon}"></i></div>
        <div class="skill-name">${skill.name}</div>
    `;
    skillsGrid.appendChild(skillCard);
});

// Re-observe new elements
const newRevealElements = document.querySelectorAll('.reveal');
newRevealElements.forEach(el => revealObserver.observe(el));

// ==================== Projects Grid with Filter ====================
const projects = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        description: 'Full-featured online store with cart, payments, and admin dashboard',
        tech: ['html', 'css', 'javascript'],
        category: 'fullstack',
        // 🔁 REPLACE THIS URL with your own project screenshot
       image: './images/p2.PNG',
        liveLink: 'ecommerce-website/index.html',   // your live demo link
        codeLink: '#'    // your github link
    },
    {
        id: 2,
        title: 'Online Backery',
        description: 'A bakery website with menu, ordering system, and contact form',
        tech: ['html','css','javascript'],
        category: 'vue',
        image: './images/pp2.PNG',
        liveLink: 'project2/index.html',
        codeLink: '#'
    },
    {
        id: 3,
        title: 'Gym Website',
        description: 'Fitness gym website with class schedules, trainer profiles, and membership info',
        tech: ['html', 'css', 'javascript'],
        category: 'react',
        image: './images/pp3.PNG',
         liveLink: 'project3/index.html',  
        codeLink: '#'
    },
    // ===== TWO NEW PROJECTS ADDED BELOW =====
    {
        id: 4,
        title: 'Restaurant website',
        description: 'A restaurant website with menu, reservation form, and contact info',
        tech: ['html', 'javascript', 'css'],
        category: 'react',
        image: './images/p4.PNG',  // Make sure to add your image file at this path
        liveLink: './project4/index.html',
        codeLink: '#'
    },
    {
        id: 5,
        title: 'Digital Clock Website',
        description: 'A modern digital clock website with a sleek design and smooth animations',
        tech: ['html', 'css', 'javascript'],
        category: 'fullstack',
        image: './images/pp4.PNG',  // Make sure to add your image file at this path
        liveLink: './project5/index.html',
        codeLink: '#'
    },
    // ========================================
];

const projectsGrid = document.getElementById('projectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
    projectsGrid.innerHTML = '';
    
    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(p => p.category === filter);
    
    filteredProjects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card reveal';
        card.innerHTML = `
            <div class="project-image-wrapper">
                <img src="${project.image}" 
                     alt="${project.title}" 
                     loading="lazy"
                     onerror="this.parentElement.innerHTML='<div class=\\'project-image-fallback\\'><i class=\\'${project.icon || 'fas fa-code'}\\'></i></div>'">
            </div>
            <div class="project-details">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank" class="btn-primary btn-sm">Live Demo <i class="fas fa-external-link-alt"></i></a>
                    <a href="${project.codeLink}" target="_blank" class="btn-outline btn-sm">Code <i class="fab fa-github"></i></a>
                </div>
            </div>
        `;
        projectsGrid.appendChild(card);
    });
    
    // Re-observe new elements for scroll animation
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// Initial render
renderProjects();

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        renderProjects(filter);
    });
});

// ==================== Reviews Slider ====================
const reviews = [
    {
        name: 'Sarah Johnson',
        company: 'TechCorp, USA',
        text: 'Adan delivered an exceptional e-commerce platform that exceeded our expectations. The attention to detail and responsive design is outstanding. Highly recommended for international projects!',
        rating: 5,
        initial: 'SJ'
    },
    {
        name: 'Michael Chen',
        company: 'Digital Solutions, UK',
        text: 'Working with Adan was a pleasure. The dashboard he built for us is not only beautiful but also incredibly performant. He understands modern web development deeply.',
        rating: 5,
        initial: 'MC'
    },
    {
        name: 'Emma Williams',
        company: 'StartUp Inc, Canada',
        text: 'Outstanding front-end development skills! Adan created a responsive web app that works flawlessly across all devices. His code quality is top-notch.',
        rating: 5,
        initial: 'EW'
    },
    {
        name: 'Ahmed Hassan',
        company: 'TechVentures, UAE',
        text: 'Adan is a talented developer who delivers world-class results. His understanding of UI/UX principles and modern frameworks is impressive. Will definitely work with him again.',
        rating: 5,
        initial: 'AH'
    },
];

const reviewsTrack = document.getElementById('reviewsTrack');
const reviewsDots = document.getElementById('reviewsDots');
const prevBtn = document.getElementById('prevReview');
const nextBtn = document.getElementById('nextReview');
let currentReview = 0;

function renderReviews() {
    reviewsTrack.innerHTML = '';
    reviewsDots.innerHTML = '';
    
    reviews.forEach((review, index) => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-avatar">${review.initial}</div>
            <div class="review-stars">
                ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
            </div>
            <p class="review-text">"${review.text}"</p>
            <div class="review-author">${review.name}</div>
            <div class="review-company">${review.company}</div>
        `;
        reviewsTrack.appendChild(card);
        
        const dot = document.createElement('div');
        dot.className = `dot ${index === currentReview ? 'active' : ''}`;
        dot.addEventListener('click', () => goToReview(index));
        reviewsDots.appendChild(dot);
    });
    
    updateSlider();
}

function updateSlider() {
    reviewsTrack.style.transform = `translateX(-${currentReview * 100}%)`;
    
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentReview);
    });
}

function goToReview(index) {
    currentReview = index;
    updateSlider();
}

function nextReview() {
    currentReview = (currentReview + 1) % reviews.length;
    updateSlider();
}

function prevReview() {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    updateSlider();
}

prevBtn.addEventListener('click', prevReview);
nextBtn.addEventListener('click', nextReview);

// Auto-slide reviews
let reviewInterval = setInterval(nextReview, 5000);

// Pause on hover
const reviewsSlider = document.querySelector('.reviews-slider');
reviewsSlider.addEventListener('mouseenter', () => clearInterval(reviewInterval));
reviewsSlider.addEventListener('mouseleave', () => {
    reviewInterval = setInterval(nextReview, 5000);
});

// Initial render
renderReviews();

// ==================== Contact Form ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple animation
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            contactForm.reset();
        }, 2000);
    }, 1500);
});

// ==================== Back to Top ====================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ==================== Initialize ====================
console.log('🚀 Portfolio loaded successfully!');
console.log('👩‍💻 Adan Shehzadi - Front-End Developer');
console.log('🌍 Ready for international clients!');