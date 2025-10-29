// Admin JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (localStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = 'admin-login.html';
        return;
    }

    // Initialize admin functionality
    initAdminNavigation();
    initMenuManagement();
    initReservationsManagement();
    initMessagesManagement();
    loadDashboardData();
});

function initAdminNavigation() {
    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('adminLoggedIn');
        window.location.href = 'admin-login.html';
    });

    // Sidebar navigation
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active link
            document.querySelectorAll('.sidebar .nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.add('d-none');
            });
            document.getElementById(targetId).classList.remove('d-none');
        });
    });
}

function initMenuManagement() {
    // Load menu items
    loadMenuItems();
    
    // Save new menu item
    document.getElementById('saveMenuItem').addEventListener('click', function() {
        const itemData = {
            id: Date.now(), // Simple ID generation
            name: document.getElementById('itemName').value,
            category: document.getElementById('itemCategory').value,
            price: parseFloat(document.getElementById('itemPrice').value),
            description: document.getElementById('itemDescription').value,
            image: document.getElementById('itemImage').value || 'img/placeholder.jpg'
        };
        
        saveMenuItem(itemData);
        $('#addMenuItemModal').modal('hide');
        document.getElementById('addMenuItemForm').reset();
    });
}

function initReservationsManagement() {
    loadReservations();
}

function initMessagesManagement() {
    loadMessages();
}

function loadDashboardData() {
    // In a real app, you would fetch this from a backend
    const menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    
    document.getElementById('totalMenuItems').textContent = menuItems.length;
    document.getElementById('totalReservations').textContent = reservations.length;
    document.getElementById('newMessages').textContent = messages.filter(m => !m.read).length;
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('todayReservations').textContent = 
        reservations.filter(r => r.date === today).length;
}

function loadMenuItems() {
    const menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    const tableBody = document.getElementById('menuItemsTable');
    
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
    `).join('');
}

function saveMenuItem(itemData) {
    let menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    
    const existingIndex = menuItems.findIndex(item => item.id === itemData.id);
    if (existingIndex >= 0) {
        // Update existing item
        menuItems[existingIndex] = itemData;
    } else {
        // Add new item
        menuItems.push(itemData);
    }
    
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    loadMenuItems();
    loadDashboardData();
}

function editMenuItem(id) {
    const menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    const item = menuItems.find(item => item.id === id);
    
    if (item) {
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemCategory').value = item.category;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemDescription').value = item.description;
        document.getElementById('itemImage').value = item.image;
        
        // Store the ID for updating
        document.getElementById('addMenuItemForm').dataset.editingId = id;
        $('#addMenuItemModal').modal('show');
    }
}

function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        let menuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
        menuItems = menuItems.filter(item => item.id !== id);
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        loadMenuItems();
        loadDashboardData();
    }
}

function loadReservations() {
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const tableBody = document.getElementById('reservationsTable');
    
    tableBody.innerHTML = reservations.map(reservation => `
        <tr>
            <td>${reservation.name}</td>
            <td>${reservation.email}</td>
            <td>${reservation.phone}</td>
            <td>${reservation.date}</td>
            <td>${reservation.time}</td>
            <td>${reservation.guests}</td>
            <td>
                <span class="badge badge-success">Confirmed</span>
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

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    const tableBody = document.getElementById('messagesTable');
    
    tableBody.innerHTML = messages.map(message => `
        <tr>
            <td>${message.name}</td>
            <td>${message.email}</td>
            <td>${message.message.substring(0, 50)}...</td>
            <td>${new Date().toLocaleDateString()}</td>
            <td>
                <span class="badge ${message.read ? 'badge-secondary' : 'badge-primary'}">
                    ${message.read ? 'Read' : 'New'}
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

// Sample data initialization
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
            }
        ];
        localStorage.setItem('menuItems', JSON.stringify(sampleMenuItems));
    }
}

// Initialize sample data on first load
initializeSampleData();