// Sample cart data
let cartItems = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        quantity: 1,
        liked: false,
        image: "https://via.placeholder.com/80x80/3498db/ffffff?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        quantity: 2,
        liked: true,
        image: "https://via.placeholder.com/80x80/e74c3c/ffffff?text=Watch"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        price: 49.99,
        quantity: 1,
        liked: false,
        image: "https://via.placeholder.com/80x80/2ecc71/ffffff?text=Backpack"
    },
    {
        id: 4,
        name: "Bluetooth Speaker",
        price: 79.99,
        quantity: 1,
        liked: false,
        image: "https://via.placeholder.com/80x80/9b59b6/ffffff?text=Speaker"
    }
];

// DOM Elements
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');

// Initialize the cart
function initCart() {
    renderCartItems();
    updateTotalPrice();
}

// Render cart items
function renderCartItems() {
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 3em; margin-bottom: 15px;"></i>
                <h2>Your cart is empty</h2>
                <p>Add some items to get started!</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn decrease" onclick="decreaseQuantity(${item.id})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase" onclick="increaseQuantity(${item.id})">+</button>
            </div>
            <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
            <button class="like-btn ${item.liked ? 'liked' : ''}" onclick="toggleLike(${item.id})">
                <i class="fas fa-heart"></i>
            </button>
            <button class="delete-btn" onclick="deleteItem(${item.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `).join('');
}

// Update total price
function updateTotalPrice() {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = total.toFixed(2);
}

// Increase quantity
function increaseQuantity(itemId) {
    const item = cartItems.find(item => item.id === itemId);
    if (item) {
        item.quantity++;
        renderCartItems();
        updateTotalPrice();
    }
}

// Decrease quantity
function decreaseQuantity(itemId) {
    const item = cartItems.find(item => item.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        renderCartItems();
        updateTotalPrice();
    }
}

// Toggle like status
function toggleLike(itemId) {
    const item = cartItems.find(item => item.id === itemId);
    if (item) {
        item.liked = !item.liked;
        renderCartItems();
    }
}

// Delete item from cart
function deleteItem(itemId) {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
        cartItems = cartItems.filter(item => item.id !== itemId);
        renderCartItems();
        updateTotalPrice();
        
        // Show notification
        showNotification('Item removed from cart');
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add event listeners for keyboard accessibility
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' || event.key === ' ') {
        const activeElement = document.activeElement;
        if (activeElement.classList.contains('quantity-btn')) {
            event.preventDefault();
            activeElement.click();
        }
    }
});

// Enhanced version with localStorage persistence
function saveCartToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(cartItems));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
    }
}

// Modified functions to include storage
function initCartWithStorage() {
    loadCartFromStorage();
    renderCartItems();
    updateTotalPrice();
}

function increaseQuantityWithStorage(itemId) {
    increaseQuantity(itemId);
    saveCartToStorage();
}

function decreaseQuantityWithStorage(itemId) {
    decreaseQuantity(itemId);
    saveCartToStorage();
}

function toggleLikeWithStorage(itemId) {
    toggleLike(itemId);
    saveCartToStorage();
}

function deleteItemWithStorage(itemId) {
    deleteItem(itemId);
    saveCartToStorage();
}

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', initCart);

// Alternative: Use with localStorage (uncomment the following line to enable persistence)
// document.addEventListener('DOMContentLoaded', initCartWithStorage);
