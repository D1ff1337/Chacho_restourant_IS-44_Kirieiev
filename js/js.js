// Коли вся сторінка завантажиться, запустити головні функції
document.addEventListener('DOMContentLoaded', function() {
    // Запускаємо налаштування навігації
    initNavigation();
    // Запускаємо ефекти при прокрутці
    initScrollEffects();
    // Запускаємо навігацію по меню
    initMenuNavigation();
    // Запускаємо анімації появи
    initFadeAnimations();
    // Запускаємо налаштування форм
    initForms(); 
});

// Функція для налаштування навігації
function initNavigation() {
    // Знаходимо навігаційну панель
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        // Слухаємо прокрутку сторінки
        window.addEventListener('scroll', () => {
            // Додаємо клас, якщо прокрутили більше 50 пікселів
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
        
    }

    // Знаходимо кнопку повернення нагору
    const goToTopBtn = document.querySelector('.gotoupbtn');
    if (goToTopBtn) {
        // Слухаємо прокрутку сторінки
        window.addEventListener('scroll', () => {
            // Перевіряємо, чи прокрутили більше 300 пікселів
            const isVisible = window.scrollY > 300;
            // Поазуємо або ховаємо кнопку
            goToTopBtn.classList.toggle('show', isVisible);
            
            // Додатково керуємо прозорістю та видимістю
            if (goToTopBtn.style) {
                goToTopBtn.style.opacity = isVisible ? '1' : '0';
                goToTopBtn.style.visibility = isVisible ? 'visible' : 'hidden';
            }
        });

        // Слухаємо натискання на кнопку вгору
        goToTopBtn.addEventListener('click', (e) => {
            // Забороняємо стандартну поведінку посилання
            e.preventDefault();
            // Плавно прокручуємо сторінку на самий початок
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    // Запускаємо налаштування модальних вікон
    initModalHandlers();
}

// Функція для налаштування модальних вікон
function initModalHandlers() {
    // Встановлюємо мінімальну дату для резервації
    const reserveDateInput = document.getElementById('reserveDate');
    if (reserveDateInput) {
        // Отримуємо сьогоднішню дату
        const today = new Date().toISOString().split('T')[0];
        // Забороняємо вибирати минулі дати
        reserveDateInput.min = today;
    }
}

// Функції для повідомлень, це просто приклади
function showLoginMessage() {
    alert('Це повідомлення про вхід для демонстрації');
    // Ховаємо модальне вікно
    $('#loginModal').modal('hide');
}

function showSignupMessage() {
    alert('Тут була б реєстрація користувача');
}

function showReservationMessage() {
    alert('Дякуємо за бронювання! Це демо-повідомлення');
    // Ховаємо модальне вікно
    $('#reservationModal').modal('hide');
}

// Функція для перемикання стану входу, це демо
function toggleLoginState() {
    const loginBtn = document.querySelector('[data-target="#loginModal"]');
    const userMenu = document.querySelector('.user-menu');
    
    // Ховаємо кнопку Вхід і показуємо меню користувача
    if (loginBtn && userMenu) {
        loginBtn.style.display = 'none';
        userMenu.style.display = 'flex';
    }
}

// Функція для ефектів при прокрутці, як от підсвітка меню
function initScrollEffects() {
    // Знаходимо всі секції, за якими треба слідкувати
    const scrollSpySections = document.querySelectorAll('[data-spy="scroll"] [id]');
    // Знаходимо всі посилання в навігації
    const navLinks = document.querySelectorAll('.breadcrumb-item a');

    if (scrollSpySections.length > 0 && navLinks.length > 0) {
        // Слухаємо прокрутку сторінки
        window.addEventListener('scroll', () => {
            let current = '';
            // Перевіряємо кожну секцію
            scrollSpySections.forEach(section => {
                const sectionTop = section.offsetTop;
                // Якщо ми докрутили до секції, запам'ятовуємо її
                if (window.pageYOffset >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });

            // Перевіряємо кожне посилання
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                // Робимо посилання активним, якщо воно веде на поточну секцію
                link.classList.toggle('active', href.includes(current));
            });
        });
    }
}

// Функція для навігації по категоріях меню
function initMenuNavigation() {
    // Знаходимо всі посилання в меню
    const menuNavLinks = document.querySelectorAll('.menu-nav .nav-link');
    if (menuNavLinks.length > 0) {
        // Додаємо кожному посиланню обробник натискання
        menuNavLinks.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                // Забороняємо стандартну поведінку
                e.preventDefault();
                // Знаходимо ціль, куди веде посилання
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    // Плавно прокручуємо до цієї цілі
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Знаходимо всі секції категорій меню
        const menuSections = document.querySelectorAll('.menu-category');
        if (menuSections.length > 0) {
            // Слухаємо прокрутку, щоб підсвічувати посилання
            window.addEventListener('scroll', () => {
                let current = '';
                // Перевіряємо, яка категорія зараз на екрані
                menuSections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (window.scrollY >= sectionTop - 100) {
                        current = section.getAttribute('id');
                    }
                });

                // Робимо активним потрібне посилання
                menuNavLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
                });
            });
        }
    }
}

// Функція для плавної появи елементів при прокрутці
function initFadeAnimations() {
    // Знаходимо всі елементи, які мають з'являтися
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0) {
        // Створюємо спостерігача
        const observer = new IntersectionObserver((entries) => {
            // Перевіряємо всі елементи, за якими стежимо
            entries.forEach(entry => {
                // Якщо елемент з'явився на екрані
                if (entry.isIntersecting) {
                    // Додаємо йому клас, щоб він став видимим
                    entry.target.classList.add('visible');
                    // Більше за ним не стежимо
                    observer.unobserve(entry.target);
                }
            });
        }, { 
            // Налаштування спостерігача
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Запускаємо спостереження за кожним елементом
        fadeElements.forEach(el => observer.observe(el));
    }
}

// Функція для налаштування всіх форм
function initForms() {
    // Форма бронювання
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        // Слухаємо відправку форми
        reservationForm.addEventListener('submit', function(e) {
            // Забороняємо сторінці перезавантажуватись
            e.preventDefault();
            
            // Збираємо дані з полів форми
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
            
          
            // Дістаємо старі бронювання з пам'яті браузера
            let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
            // Додаємо нове бронювання
            reservations.push(reservationData);
            // Зберігаємо оновлений список назад у пам'ять
            localStorage.setItem('reservations', JSON.stringify(reservations));
            
            alert('Дякуємо за бронювання!');
            // Очищуємо форму
            this.reset();
            
            // Знову встановлюємо мінімальну дату
            const dateInput = document.getElementById('date');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
            }
        });
    }

  
    // Контактна форма
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Слухаємо відправку форми
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Збираємо дані з полів
            const messageData = {
                id: Date.now(),
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                message: document.getElementById('contactMessage').value,
                read: false,
                timestamp: new Date().toISOString()
            };
            
            
            // Дістаємо старі повідомлення
            let messages = JSON.parse(localStorage.getItem('messages') || '[]');
            // Додаємо нове
            messages.push(messageData);
            // Зберігаємо в пам'ять браузера
            localStorage.setItem('messages', JSON.stringify(messages));
            
            alert('Дякуємо за повідомлення!');
            // Очищуємо форму
            this.reset();
        });
    }

    // Форма входу для адміна
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        // Слухаємо відправку
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Отримуємо логін та пароль
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            
            // Перевіряємо логін та пароль, тут вони прості
            if (username === 'admin' && password === 'admin123') {
                // Якщо все вірно, зберігаємо в пам'ять, що адмін увійшов
                localStorage.setItem('adminLoggedIn', 'true');
                // Перенаправляємо на сторінку адмінки
                window.location.href = 'admin-dashboard.html';
            } else {
                // Якщо невірно, показуємо помилку
                alert('Неправильні дані! Спробуйте: admin / admin123');
            }
        });
        
     
        // Перевіряємо, чи адмін вже увійшов раніше
        if (localStorage.getItem('adminLoggedIn') === 'true') {
            // Якщо так, одразу перенаправляємо в адмінку
            window.location.href = 'admin-dashboard.html';
        }
    }
}

// Допоміжна функція Дебаунс
// Вона виконує функцію тільки один раз після того, як дія припинилася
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

// Допоміжна функція Тротл
// Вона дозволяє функції виконуватись не частіше, ніж раз на певний час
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

// Приклад використання Тротл для прокрутки
// Ця функція буде спрацьовувати не частіше, ніж раз на 100 мілісекунд
window.addEventListener('scroll', throttle(function() {
  // Тут міг би бути якийсь код
}, 100));


// Функція для створення прикладів даних
function initializeSampleData() {
    // Перевіряємо, чи є вже дані про меню в пам'яті
    if (!localStorage.getItem('menuItems')) {
        // Якщо немає, створюємо приклад меню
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
        // Зберігаємо приклад меню в пам'ять
        localStorage.setItem('menuItems', JSON.stringify(sampleMenuItems));
    }
    
   
    // Якщо немає списку бронювань, створюємо порожній
    if (!localStorage.getItem('reservations')) {
        localStorage.setItem('reservations', JSON.stringify([]));
    }
    
    // Якщо немає списку повідомлень, створюємо порожній
    if (!localStorage.getItem('messages')) {
        localStorage.setItem('messages', JSON.stringify([]));
    }
}

// Запускаємо функцію створення прикладів даних
initializeSampleData();



document.addEventListener('DOMContentLoaded', () => {
    loadMenuFromDB();
});

async function loadMenuFromDB() {
    try {
       
        const response = await fetch('http://localhost:3000/api/dishes');
        if (!response.ok) throw new Error('Ошибка связи с сервером');
        
        const dishes = await response.json();
        
      
        const breakfastContainer = document.getElementById('breakfast-container');
        const lunchContainer = document.getElementById('lunch-container');
        const beveragesContainer = document.getElementById('beverages-container');

      
        breakfastContainer.innerHTML = '';
        lunchContainer.innerHTML = '';
        beveragesContainer.innerHTML = '';

        dishes.forEach(dish => {
           
            let targetContainer = null;

            if (dish.category_uk === 'Закуски') {
                targetContainer = breakfastContainer;
            } else if (['Перші страви', 'Салати', 'Основні страви'].includes(dish.category_uk)) {
                targetContainer = lunchContainer;
            } else if (['Десерти', 'Напої'].includes(dish.category_uk)) {
                targetContainer = beveragesContainer;
            } else {
                targetContainer = lunchContainer; 
            }

         
            const cardHTML = `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="menu-card">
                        <img src="img/logo2.png" class="menu-card-image" alt="${dish.name_uk}" style="object-fit: contain; padding: 20px;">
                        <div class="menu-card-body">
                            <div class="menu-item-header">
                                <h3 class="menu-item-name">${dish.name_uk}</h3>
                                <div class="menu-item-price">${Math.floor(dish.price)} грн</div>
                            </div>
                            <p class="menu-item-description">
                                ${dish.description_uk} <br>
                                <small class="text-muted">Вага: ${dish.weight_grams}г</small>
                            </p>
                             <button class="btn btn-primary btn-sm mt-2" onclick="addToCart(${dish.id})">Order</button>
                        </div>
                    </div>
                </div>
            `;

          
            if (targetContainer) {
                targetContainer.insertAdjacentHTML('beforeend', cardHTML);
            }
        });

    } catch (error) {
        console.error('Ошибка загрузки меню:', error);
     
        document.getElementById('lunch-container').innerHTML = '<p class="text-center text-danger">Menu could not be loaded. Check server.</p>';
    }
}


function addToCart(id) {
    alert(`Блюдо ID ${id} добавлено в заказ!`);
}