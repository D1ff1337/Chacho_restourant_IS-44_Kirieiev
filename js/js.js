document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollEffects();
    initMenuNavigation();
    initFadeAnimations();
    initForms(); // Додаємо ініціалізацію форм
});

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
        
    }

    const goToTopBtn = document.querySelector('.gotoupbtn');
    if (goToTopBtn) {
        window.addEventListener('scroll', () => {
            const isVisible = window.scrollY > 300;
            goToTopBtn.classList.toggle('show', isVisible);
            
            if (goToTopBtn.style) {
                goToTopBtn.style.opacity = isVisible ? '1' : '0';
                goToTopBtn.style.visibility = isVisible ? 'visible' : 'hidden';
            }
        });

        goToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    initModalHandlers();
}

function initModalHandlers() {
    // Встановлюємо мінімальну дату для резервації
    const reserveDateInput = document.getElementById('reserveDate');
    if (reserveDateInput) {
        const today = new Date().toISOString().split('T')[0];
        reserveDateInput.min = today;
    }
}

// Функції для повідомлень (без реального функціоналу)
function showLoginMessage() {
    alert('Login functionality is for demonstration purposes only. In a real application, this would authenticate users.');
    $('#loginModal').modal('hide');
}

function showSignupMessage() {
    alert('User registration would be implemented here in a production environment.');
}

function showReservationMessage() {
    alert('Thank you for your reservation request! This is a demo - in a real app, your reservation would be processed.');
    $('#reservationModal').modal('hide');
}

// Функція для перемикання стану входу (демо)
function toggleLoginState() {
    const loginBtn = document.querySelector('[data-target="#loginModal"]');
    const userMenu = document.querySelector('.user-menu');
    
    if (loginBtn && userMenu) {
        loginBtn.style.display = 'none';
        userMenu.style.display = 'flex';
    }
}

function initScrollEffects() {
    const scrollSpySections = document.querySelectorAll('[data-spy="scroll"] [id]');
    const navLinks = document.querySelectorAll('.breadcrumb-item a');

    if (scrollSpySections.length > 0 && navLinks.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';
            scrollSpySections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.pageYOffset >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                link.classList.toggle('active', href.includes(current));
            });
        });
    }
}

function initMenuNavigation() {
    const menuNavLinks = document.querySelectorAll('.menu-nav .nav-link');
    if (menuNavLinks.length > 0) {
        menuNavLinks.forEach(anchor => {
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

        const menuSections = document.querySelectorAll('.menu-category');
        if (menuSections.length > 0) {
            window.addEventListener('scroll', () => {
                let current = '';
                menuSections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (window.scrollY >= sectionTop - 100) {
                        current = section.getAttribute('id');
                    }
                });

                menuNavLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
                });
            });
        }
    }
}

function initFadeAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));
    }
}


function initForms() {
    // Reservation form
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const reservationData = {
                id: Date.now(),
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                guests: document.getElementById('guests').value,
                phone: document.getElementById('phone').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                requests: document.getElementById('specialRequests').value,
                timestamp: new Date().toISOString()
            };
            
          
            let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
            reservations.push(reservationData);
            localStorage.setItem('reservations', JSON.stringify(reservations));
            
            alert('Thank you for your reservation! We will confirm shortly.');
            this.reset();
            
            
            const dateInput = document.getElementById('date');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
            }
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const messageData = {
                id: Date.now(),
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                message: document.getElementById('contactMessage').value,
                read: false,
                timestamp: new Date().toISOString()
            };
            
            
            let messages = JSON.parse(localStorage.getItem('messages') || '[]');
            messages.push(messageData);
            localStorage.setItem('messages', JSON.stringify(messages));
            
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Admin login form
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple authentication (in real app, use proper backend)
            if (username === 'admin' && password === 'admin123') {
                localStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'admin-dashboard.html';
            } else {
                alert('Invalid credentials! Try: admin / admin123');
            }
        });
        
        // Check if already logged in
        if (localStorage.getItem('adminLoggedIn') === 'true') {
            window.location.href = 'admin-dashboard.html';
        }
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}


window.addEventListener('scroll', throttle(function() {
  
}, 100));


function initializeSampleData() {
    if (!localStorage.getItem('menuItems')) {
        const sampleMenuItems = [
            {
                id: 1,
                name: "Bread Toast",
                category: "breakfast",
                price: 15,
                description: "Crispy toast served with your choice of eggs or homemade jam",
                image: "img/menupage/breadtoast.jpg"
            },
            {
                id: 2,
                name: "Pancakes",
                category: "breakfast",
                price: 15,
                description: "Fluffy pancakes with chocolate, strawberry, syrup or whip cream",
                image: "img/menupage/pancake.jpg"
            },
            {
                id: 3,
                name: "Bibimbap",
                category: "lunch",
                price: 18,
                description: "Korean rice bowl with chicken, pork, seafood or vegan options",
                image: "img/menupage/bibimbap.jpg"
            }
        ];
        localStorage.setItem('menuItems', JSON.stringify(sampleMenuItems));
    }
    
   
    if (!localStorage.getItem('reservations')) {
        localStorage.setItem('reservations', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('messages')) {
        localStorage.setItem('messages', JSON.stringify([]));
    }
}


initializeSampleData();