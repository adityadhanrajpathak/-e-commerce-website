const products = [
    {
        id: 1,
        title: "LUXETRA Pulse Headphones",
        price: 24999,
        image: "assets/product_headphones_1779379787424.png",
        category: "audio"
    },
    {
        id: 2,
        title: "LUXETRA Chronos Watch",
        price: 39999,
        image: "assets/product_watch_1779380027252.png",
        category: "wearables"
    },
    {
        id: 3,
        title: "LUXETRA Vision Camera",
        price: 89999,
        image: "assets/product_camera_1779380099460.png",
        category: "photography"
    },
    {
        id: 4,
        title: "LUXETRA Nova Earbuds",
        price: 12999,
        image: "assets/product_earbuds_1779380747910.png",
        category: "audio"
    },
    {
        id: 5,
        title: "LUXETRA Boom Speaker",
        price: 17999,
        image: "assets/product_speaker_1779381092660.png",
        category: "audio"
    },
    {
        id: 6,
        title: "LUXETRA Pro Series Drone",
        price: 149999,
        image: "assets/product_camera_1779380099460.png",
        category: "photography"
    },
    {
        id: 7,
        title: "LUXETRA Nexus Smartwatch",
        price: 45999,
        image: "assets/product_watch_1779380027252.png",
        category: "wearables"
    },
    {
        id: 8,
        title: "LUXETRA Studio Monitor Headphones",
        price: 34999,
        image: "assets/product_headphones_1779379787424.png",
        category: "audio"
    },
    {
        id: 9,
        title: "LUXETRA Quantum Action Camera",
        price: 32999,
        image: "assets/product_camera_1779380099460.png",
        category: "photography"
    },
    {
        id: 10,
        title: "LUXETRA Aura Soundbar",
        price: 29999,
        image: "assets/product_speaker_1779381092660.png",
        category: "audio"
    },
    {
        id: 11,
        title: "LUXETRA Elite Wireless Earbuds",
        price: 15999,
        image: "assets/product_earbuds_1779380747910.png",
        category: "audio"
    },
    {
        id: 12,
        title: "LUXETRA Zenith Fitness Tracker",
        price: 9999,
        image: "assets/product_watch_1779380027252.png",
        category: "wearables"
    }
];

function formatPrice(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

let cart = JSON.parse(localStorage.getItem('aether_cart')) || [];

function renderFeaturedProducts() {
    const grid = document.getElementById('featured-products');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card glass">
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <div class="product-title">${product.title}</div>
                <div class="product-price">${formatPrice(product.price)}</div>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('aether_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    const itemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    if (countEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.textContent = totalItems;
        countEl.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    if (itemsContainer) {
        if (cart.length === 0) {
            itemsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Your cart is empty.</p>';
        } else {
            itemsContainer.innerHTML = cart.map(item => `
                <div style="display: flex; gap: 1rem; margin-bottom: 1rem; align-items: center; background: rgba(0,0,0,0.2); padding: 0.75rem; border-radius: 8px;">
                    <img src="${item.image}" alt="${item.title}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
                    <div style="flex: 1;">
                        <div style="font-size: 0.9rem; font-weight: 500;">${item.title}</div>
                        <div style="color: var(--secondary-neon); font-size: 0.85rem;">${formatPrice(item.price)}</div>
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem;">
                            <button onclick="updateQuantity(${item.id}, -1)" style="background: rgba(255,255,255,0.1); border: none; color: white; width: 22px; height: 22px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">−</button>
                            <span style="font-size: 0.85rem;">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" style="background: rgba(255,255,255,0.1); border: none; color: white; width: 22px; height: 22px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">+</button>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #ff4757; cursor: pointer; font-size: 1.1rem;">
                        <ion-icon name="trash-outline"></ion-icon>
                    </button>
                </div>
            `).join('');
        }
    }
    
    if (totalEl) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        totalEl.textContent = formatPrice(total);
    }
}

// Cart Sidebar Logic
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');

function openCart() {
    if(cartSidebar && cartOverlay) {
        cartSidebar.style.right = '0';
        cartOverlay.style.display = 'block';
    }
}

function closeCart() {
    if(cartSidebar && cartOverlay) {
        cartSidebar.style.right = '-400px';
        cartOverlay.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    updateCartUI();
    
    const cartToggleBtn = document.getElementById('cart-toggle');
    if(cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
    
    const closeCartBtn = document.getElementById('close-cart');
    if(closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    
    const cartOverlayEl = document.getElementById('cart-overlay');
    if(cartOverlayEl) cartOverlayEl.addEventListener('click', closeCart);
});
