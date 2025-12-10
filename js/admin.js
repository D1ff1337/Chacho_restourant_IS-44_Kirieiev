// Коли вся сторінка завантажиться, запустити цей код
document.addEventListener('DOMContentLoaded', function() {
    // Перевіряємо, чи увійшов адмін
    if (localStorage.getItem('adminLoggedIn') !== 'true') {
        // Якщо ні, відправляємо на сторінку входу
        window.location.href = 'admin-login.html';
        return; // Зупиняємо виконання коду
    }

    // Запускаємо головні функції для сторінки адміна
    initAdminNavigation(); // Навігація
    initMenuManagement(); // Керування меню
    initReservationsManagement(); // Керування бронюваннями
    initMessagesManagement(); // Керування повідомленнями
    loadDashboardData(); // Завантаження даних для головної панелі
});

// Функція для налаштування навігації адміна
function initAdminNavigation() {
    // Функціонал для кнопки виходу
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault(); // Забороняємо стандартну дію посилання
        // Видаляємо запис про те, що адмін увійшов
        localStorage.removeItem('adminLoggedIn');
        // Відправляємо на сторінку входу
        window.location.href = 'admin-login.html';
    });

    // Навігація по бічній панелі
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Робимо всі посилання неактивними
            document.querySelectorAll('.sidebar .nav-link').forEach(l => l.classList.remove('active'));
            // Робимо натиснуте посилання активним
            this.classList.add('active');
            
            // Отримуємо назву секції, яку треба показати
            const targetId = this.getAttribute('href').substring(1);
            // Ховаємо всі секції контенту
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.add('d-none');
            });
            // Показуємо потрібну секцію
            document.getElementById(targetId).classList.remove('d-none');
        });
    });
}

// Функція для налаштування керування меню
function initMenuManagement() {
    // Завантажуємо страви з меню
    loadMenuItems();
    
    // Слухаємо натискання на кнопку збереження страви
    document.getElementById('saveMenuItem').addEventListener('click', function() {
        // Збираємо дані про страву з форми
        const itemData = {
            id: Date.now(), // Простий спосіб дати унікальний номер
            name: document.getElementById('itemName').value,
            category: document.getElementById('itemCategory').value,
            price: parseFloat(document.getElementById('itemPrice').value),
            description: document.getElementById('itemDescription').value,
            image: document.getElementById('itemImage').value || 'img/placeholder.jpg' // Якщо зображення немає, ставимо стандартне
        };
        
        // Зберігаємо страву
        saveMenuItem(itemData);
        // Ховаємо вікно для додавання
        $('#addMenuItemModal').modal('hide');
        // Очищуємо форму
        document.getElementById('addMenuItemForm').reset();
    });
}

// Функція для керування бронюваннями
function initReservationsManagement() {
    // Завантажуємо список бронювань
    loadReservations();
}

// Функція для керування повідомленнями
function initMessagesManagement() {
    // Завантажуємо список повідомлень
    loadMessages();
}

// Функція для завантаження даних на головну панель
function loadDashboardData() {
    // Дістаємо дані з пам'яті браузера
    const menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    
    // Показуємо кількість страв, бронювань і повідомлень
    document.getElementById('totalMenuItems').textContent = menuItems.length;
    document.getElementById('totalReservations').textContent = reservations.length;
    document.getElementById('newMessages').textContent = messages.filter(m => !m.read).length; // Рахуємо тільки непрочитані
    
    // Рахуємо, скільки бронювань на сьогодні
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('todayReservations').textContent = 
        reservations.filter(r => r.date === today).length;
}

// Функція для завантаження страв у таблицю
function loadMenuItems() {
    const menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    const tableBody = document.getElementById('menuItemsTable');
    
    // Створюємо рядок таблиці для кожної страви
    tableBody.innerHTML = menuItems.map(item => `
        <tr>
            <td><img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover;"></td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>$${item.price}</td>
            <td>${item.description}</td>
            <td>
                <button class="btn btn-sm btn-warning mr-1" onclick="editMenuItem(${item.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteMenuItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join(''); // З'єднуємо всі рядки в один текст
}

// Функція для збереження страви
function saveMenuItem(itemData) {
    let menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    
    // Шукаємо, чи є вже страва з таким номером
    const existingIndex = menuItems.findIndex(item => item.id === itemData.id);
    if (existingIndex >= 0) {
        // Якщо є, оновлюємо її
        menuItems[existingIndex] = itemData;
    } else {
        // Якщо немає, додаємо як нову
        menuItems.push(itemData);
    }
    
    // Зберігаємо оновлений список назад у пам'ять
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    // Оновлюємо таблицю на сторінці
    loadMenuItems();
    // Оновлюємо дані на головній панелі
    loadDashboardData();
}

// Функція для редагування страви
function editMenuItem(id) {
    const menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    // Знаходимо потрібну страву за її номером
    const item = menuItems.find(item => item.id === id);
    
    if (item) {
        // Заповнюємо форму даними цієї страви
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemCategory').value = item.category;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemDescription').value = item.description;
        document.getElementById('itemImage').value = item.image;
        
        // Зберігаємо номер страви, яку редагуємо
        document.getElementById('addMenuItemForm').dataset.editingId = id;
        // Показуємо вікно для редагування
        $('#addMenuItemModal').modal('show');
    }
}

// Функція для видалення страви
function deleteMenuItem(id) {
    // Питаємо підтвердження перед видаленням
    if (confirm('Ви впевнені, що хочете видалити цю страву?')) {
        let menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
        // Створюємо новий список без цієї страви
        menuItems = menuItems.filter(item => item.id !== id);
        // Зберігаємо новий список
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        // Оновлюємо таблицю та головну панель
        loadMenuItems();
        loadDashboardData();
    }
}

// Функція для завантаження бронювань у таблицю
function loadReservations() {
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const tableBody = document.getElementById('reservationsTable');
    
    // Створюємо рядок у таблиці для кожного бронювання
    tableBody.innerHTML = reservations.map(reservation => `
        <tr>
            <td>${reservation.name}</td>
            <td>${reservation.email}</td>
            <td>${reservation.phone}</td>
            <td>${reservation.date}</td>
            <td>${reservation.time}</td>
            <td>${reservation.guests}</td>
            <td>
                <span class="badge badge-success">Підтверджено</span>
            </td>
            <td>
                <button class="btn btn-sm btn-info mr-1">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-danger">
                    <i class="fas fa-times"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Функція для завантаження повідомлень у таблицю
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    const tableBody = document.getElementById('messagesTable');
    
    // Створюємо рядок таблиці для кожного повідомлення
    tableBody.innerHTML = messages.map(message => `
        <tr>
            <td>${message.name}</td>
            <td>${message.email}</td>
            <td>${message.message.substring(0, 50)}...</td>
            <td>${new Date().toLocaleDateString()}</td>
            <td>
                <span class="badge ${message.read ? 'badge-secondary' : 'badge-primary'}">
                    ${message.read ? 'Прочитано' : 'Нове'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-info mr-1">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Функція для створення прикладів даних
function initializeSampleData() {
    // Перевіряємо, чи є вже страви в пам'яті
    if (!localStorage.getItem('menuItems')) {
        // Якщо немає, створюємо дві страви для прикладу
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
            }
        ];
        // Зберігаємо їх у пам'ять
        localStorage.setItem('menuItems', JSON.stringify(sampleMenuItems));
    }
}

// Запускаємо створення прикладів даних при першому завантаженні
initializeSampleData();