// Global Variables
let currentUser = null;
let products = [];
let users = [];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    initializeApp();
});

// Load data from localStorage
function loadData() {
    users = JSON.parse(localStorage.getItem('petshop_users')) || [];
    products = JSON.parse(localStorage.getItem('petshop_products')) || getDefaultProducts();
    currentUser = JSON.parse(localStorage.getItem('petshop_current_user')) || null;
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('petshop_users', JSON.stringify(users));
    localStorage.setItem('petshop_products', JSON.stringify(products));
    localStorage.setItem('petshop_current_user', JSON.stringify(currentUser));
}

// Default products
function getDefaultProducts() {
    return [
        {
            id: 1,
            name: 'Royal Canin Adult Dog Food',
            description: 'Makanan premium untuk anjing dewasa dengan nutrisi lengkap dan seimbang',
            price: 250000,
            category: 'makanan',
            stock: true,
            image: 'https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        {
            id: 2,
            name: 'Cat Scratching Post',
            description: 'Mainan cakaran untuk kucing dengan bahan berkualitas tinggi',
            price: 150000,
            category: 'mainan',
            stock: true,
            image: 'https://images.pexels.com/photos/4588065/pexels-photo-4588065.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        {
            id: 3,
            name: 'Dog Shampoo Anti-Flea',
            description: 'Shampo khusus anjing untuk membersihkan dan mencegah kutu',
            price: 75000,
            category: 'perawatan',
            stock: false,
            image: 'https://images.pexels.com/photos/4588065/pexels-photo-4588065.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        {
            id: 4,
            name: 'Pet Collar Adjustable',
            description: 'Kalung hewan peliharaan yang dapat disesuaikan ukurannya',
            price: 45000,
            category: 'aksesoris',
            stock: true,
            image: 'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        {
            id: 5,
            name: 'Vitamin untuk Kucing',
            description: 'Suplemen vitamin lengkap untuk kesehatan kucing',
            price: 85000,
            category: 'obat',
            stock: true,
            image: 'https://images.pexels.com/photos/4588065/pexels-photo-4588065.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        {
            id: 6,
            name: 'Interactive Dog Toy',
            description: 'Mainan interaktif untuk melatih kecerdasan anjing',
            price: 120000,
            category: 'mainan',
            stock: true,
            image: 'https://images.pexels.com/photos/4588065/pexels-photo-4588065.jpeg?auto=compress&cs=tinysrgb&w=400'
        }
    ];
}

// Initialize App
function initializeApp() {
    if (currentUser) {
        showMainContent();
    } else {
        showAuthSection();
    }
    renderProducts();
}

// Show/Hide Sections
function showAuthSection() {
    document.getElementById('authSection').classList.remove('hidden');
    document.getElementById('mainContent').classList.add('hidden');
    updateUIForGuest();
}

function showMainContent() {
    document.getElementById('authSection').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');
    updateUIForUser();
}

function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
}

function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function showCatalog() {
    showMainContent();
}

// Update UI based on user status
function updateUIForUser() {
    document.querySelectorAll('.user-only').forEach(el => el.classList.remove('hidden'));
    document.querySelectorAll('.guest-only').forEach(el => el.classList.add('hidden'));
    document.getElementById('welcomeMsg').textContent = `Halo, ${currentUser.username}!`;
}

function updateUIForGuest() {
    document.querySelectorAll('.user-only').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.guest-only').forEach(el => el.classList.remove('hidden'));
}

// Authentication Functions
function login(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        saveData();
        showMainContent();
        alert('Login berhasil!');
    } else {
        alert('Username atau password salah!');
    }
}

function register(event) {
    event.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    // Check if username already exists
    if (users.find(u => u.username === username)) {
        alert('Username sudah digunakan!');
        return;
    }

    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('Email sudah digunakan!');
        return;
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password
    };

    users.push(newUser);
    saveData();
    showLogin();
    alert('Registrasi berhasil! Silakan login.');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('petshop_current_user');
    showAuthSection();
    alert('Logout berhasil!');
}

// Product Functions
function renderProducts() {
    const grid = document.getElementById('productGrid');
    const filteredProducts = filterProductsList();
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = '<div class="text-center" style="grid-column: 1 / -1;"><p>Tidak ada produk yang ditemukan.</p></div>';
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=400'">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                <span class="product-category">${getCategoryName(product.category)}</span>
                <div class="product-stock ${product.stock ? 'stock-available' : 'stock-out'}">
                    ${product.stock ? '✅ Tersedia' : '❌ Stok Habis'}
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="viewProduct(${product.id})">Detail</button>
                    <button class="btn btn-secondary user-only ${currentUser ? '' : 'hidden'}" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn btn-danger user-only ${currentUser ? '' : 'hidden'}" onclick="deleteProduct(${product.id})">Hapus</button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        'makanan': 'Makanan',
        'obat': 'Obat',
        'mainan': 'Mainan',
        'aksesoris': 'Aksesoris',
        'perawatan': 'Perawatan'
    };
    return categories[category] || category;
}

function filterProductsList() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const checkedCategories = Array.from(document.querySelectorAll('#categoryFilter input:checked'))
        .map(cb => cb.value);

    return products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = checkedCategories.includes('all') || 
                              checkedCategories.includes(product.category);
        
        return matchesSearch && matchesCategory;
    });
}

function filterProducts() {
    renderProducts();
}

function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('#categoryFilter input').forEach(cb => cb.checked = false);
    document.querySelector('#categoryFilter input[value="all"]').checked = true;
    renderProducts();
}

// Product CRUD Functions
function viewProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modalTitle').textContent = 'Detail Produk';
    document.getElementById('modalBody').innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 5px; margin-bottom: 1rem;" onerror="this.src='https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=400'">
        <h3>${product.name}</h3>
        <p><strong>Deskripsi:</strong> ${product.description}</p>
        <p><strong>Harga:</strong> Rp ${product.price.toLocaleString('id-ID')}</p>
        <p><strong>Kategori:</strong> ${getCategoryName(product.category)}</p>
        <p><strong>Status Stok:</strong> <span class="${product.stock ? 'stock-available' : 'stock-out'}">${product.stock ? 'Tersedia' : 'Stok Habis'}</span></p>
    `;
    document.getElementById('productModal').style.display = 'block';
}

function showAddProduct() {
    document.getElementById('modalTitle').textContent = 'Tambah Produk Baru';
    document.getElementById('modalBody').innerHTML = `
        <form onsubmit="addProduct(event)">
            <div class="form-group">
                <label>Nama Produk:</label>
                <input type="text" id="productName" required>
            </div>
            <div class="form-group">
                <label>Deskripsi:</label>
                <textarea id="productDescription" required></textarea>
            </div>
            <div class="form-group">
                <label>Harga (Rp):</label>
                <input type="number" id="productPrice" min="0" required>
            </div>
            <div class="form-group">
                <label>Kategori:</label>
                <select id="productCategory" required>
                    <option value="">Pilih Kategori</option>
                    <option value="makanan">Makanan</option>
                    <option value="obat">Obat</option>
                    <option value="mainan">Mainan</option>
                    <option value="aksesoris">Aksesoris</option>
                    <option value="perawatan">Perawatan</option>
                </select>
            </div>
            <div class="form-group">
                <label>Status Stok:</label>
                <select id="productStock" required>
                    <option value="true">Tersedia</option>
                    <option value="false">Stok Habis</option>
                </select>
            </div>
            <div class="form-group">
                <label>URL Gambar:</label>
                <input type="url" id="productImage" placeholder="https://example.com/image.jpg" required>
            </div>
            <button type="submit" class="btn btn-success">Tambah Produk</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
        </form>
    `;
    document.getElementById('productModal').style.display = 'block';
}

function addProduct(event) {
    event.preventDefault();
    
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseInt(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        stock: document.getElementById('productStock').value === 'true',
        image: document.getElementById('productImage').value
    };

    products.push(newProduct);
    saveData();
    renderProducts();
    closeModal();
    alert('Produk berhasil ditambahkan!');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modalTitle').textContent = 'Edit Produk';
    document.getElementById('modalBody').innerHTML = `
        <form onsubmit="updateProduct(event, ${id})">
            <div class="form-group">
                <label>Nama Produk:</label>
                <input type="text" id="editProductName" value="${product.name}" required>
            </div>
            <div class="form-group">
                <label>Deskripsi:</label>
                <textarea id="editProductDescription" required>${product.description}</textarea>
            </div>
            <div class="form-group">
                <label>Harga (Rp):</label>
                <input type="number" id="editProductPrice" value="${product.price}" min="0" required>
            </div>
            <div class="form-group">
                <label>Kategori:</label>
                <select id="editProductCategory" required>
                    <option value="makanan" ${product.category === 'makanan' ? 'selected' : ''}>Makanan</option>
                    <option value="obat" ${product.category === 'obat' ? 'selected' : ''}>Obat</option>
                    <option value="mainan" ${product.category === 'mainan' ? 'selected' : ''}>Mainan</option>
                    <option value="aksesoris" ${product.category === 'aksesoris' ? 'selected' : ''}>Aksesoris</option>
                    <option value="perawatan" ${product.category === 'perawatan' ? 'selected' : ''}>Perawatan</option>
                </select>
            </div>
            <div class="form-group">
                <label>Status Stok:</label>
                <select id="editProductStock" required>
                    <option value="true" ${product.stock ? 'selected' : ''}>Tersedia</option>
                    <option value="false" ${!product.stock ? 'selected' : ''}>Stok Habis</option>
                </select>
            </div>
            <div class="form-group">
                <label>URL Gambar:</label>
                <input type="url" id="editProductImage" value="${product.image}" required>
            </div>
            <button type="submit" class="btn btn-success">Update Produk</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
        </form>
    `;
    document.getElementById('productModal').style.display = 'block';
}

function updateProduct(event, id) {
    event.preventDefault();
    
    const productIndex = products.findIndex(p => p.id === id);
    if (productIndex === -1) return;

    products[productIndex] = {
        ...products[productIndex],
        name: document.getElementById('editProductName').value,
        description: document.getElementById('editProductDescription').value,
        price: parseInt(document.getElementById('editProductPrice').value),
        category: document.getElementById('editProductCategory').value,
        stock: document.getElementById('editProductStock').value === 'true',
        image: document.getElementById('editProductImage').value
    };

    saveData();
    renderProducts();
    closeModal();
    alert('Produk berhasil diupdate!');
}

function deleteProduct(id) {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
        products = products.filter(p => p.id !== id);
        saveData();
        renderProducts();
        alert('Produk berhasil dihapus!');
    }
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Modal click outside to close
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
}