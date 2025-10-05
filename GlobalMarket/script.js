
// Global variables
let currentSection = 'home';
let cartItems = [];
let wishlistItems = [];
let comparisonItems = [];
let recentlyViewed = [];

// Sample product data
const products = [
    {
        id: 101,
        name: 'Wireless Bluetooth Headphones',
        price: 79.99,
        oldPrice: 99.99,
        image: 'images/download (7).jpg',
        rating: 4.5,
        reviews: 128,
        category: 'electronics',
        inStock: true
    },
    {
        id: 102,
        name: 'Smart Fitness Watch',
        price: 199.99,
        image: 'images/1pc Heart Rate Monitoring Smart Watch & 1pc Watchband.jpg',
        rating: 4.8,
        reviews: 86,
        category: 'electronics',
        inStock: true
    },
    {
        id: 103,
        name: 'Premium Running Shoes',
        price: 89.99,
        oldPrice: 119.99,
        image: 'images/download (8).jpg',
        rating: 4.2,
        reviews: 64,
        category: 'fashion',
        inStock: true
    },
    {
        id: 104,
        name: 'Leather Travel Backpack',
        price: 69.99,
        image: 'images/bag.jpg',
        rating: 4.7,
        reviews: 42,
        category: 'fashion',
        inStock: true
    },
    {
        id: 105,
        name: 'Wireless Charging Pad',
        price: 29.99,
        image: 'images/3 in 1 Wireless Charger Stand Pad For iPhone 15 14 13 12 X Max Foldable Fast Charging Station Dock.jpg',
        rating: 4.1,
        reviews: 24,
        category: 'electronics',
        inStock: true
    },
    {
        id: 106,
        name: 'Designer Sunglasses',
        price: 49.99,
        image: 'images/download (9).jpg',
        rating: 4.6,
        reviews: 32,
        category: 'fashion',
        inStock: true
    },
    {
        id: 107,
        name: 'Bluetooth Speaker',
        price: 59.99,
        image: 'images/5 Things To Consider Before Buying A Wireless Bluetooth Speaker.jpg',
        rating: 4.3,
        reviews: 56,
        category: 'electronics',
        inStock: true
    },
    {
        id: 108,
        name: 'Fitness Tracker',
        price: 79.99,
        image: 'images/track your progress 📈.jpg',
        rating: 4.4,
        reviews: 48,
        category: 'electronics',
        inStock: true
    },
    {
        id: 109,
        name: 'Casual Sneakers',
        price: 64.99,
        image: 'images/creamtopmall Women Casual Shoes New Spring Women Shoes Fashion Embroid.jpg',
        rating: 4.0,
        reviews: 38,
        category: 'fashion',
        inStock: true
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load cart and wishlist from localStorage
    loadCartFromLocalStorage();
    loadWishlistFromLocalStorage();
    
    // Load trending products
    loadTrendingProducts();
    
    // Load recently viewed products
    loadRecentlyViewedProducts();
    
    // Initialize countdown timers
    initializeCountdownTimers();
    
    // Setup event listeners
    setupEventListeners();
    
    // Show home section by default
    showSection('home');
    
    // Show newsletter popup after 5 seconds
    setTimeout(() => {
        document.getElementById('newsletter-popup').classList.remove('hidden');
    }, 5000);
});

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    document.getElementById('mobile-menu-toggle').addEventListener('click', toggleMobileMenu);
    document.getElementById('mobile-menu-close').addEventListener('click', toggleMobileMenu);
    document.getElementById('mobile-menu-overlay').addEventListener('click', toggleMobileMenu);
    
    // Login modal
    document.getElementById('login-btn').addEventListener('click', () => {
        document.getElementById('login-modal').classList.remove('hidden');
    });
    document.getElementById('close-login').addEventListener('click', () => {
        document.getElementById('login-modal').classList.add('hidden');
    });
    
    // Cart and wishlist sidebars
    document.getElementById('cart-btn').addEventListener('click', toggleCartSidebar);
    document.getElementById('wishlist-btn').addEventListener('click', toggleWishlistSidebar);
    document.getElementById('close-cart').addEventListener('click', toggleCartSidebar);
    document.getElementById('close-wishlist').addEventListener('click', toggleWishlistSidebar);
    
    // Chatbot
    document.getElementById('chatbot-button').addEventListener('click', toggleChatbot);
    document.getElementById('close-chatbot').addEventListener('click', toggleChatbot);
    document.getElementById('send-message').addEventListener('click', sendMessage);
    document.getElementById('chat-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Newsletter popup
    document.getElementById('close-newsletter').addEventListener('click', () => {
        document.getElementById('newsletter-popup').classList.add('hidden');
    });
    
    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Quick view modal
    document.getElementById('close-quick-view').addEventListener('click', () => {
        document.getElementById('quick-view-modal').classList.add('hidden');
    });
    
    // Comparison sidebar
    document.getElementById('close-comparison').addEventListener('click', toggleComparisonSidebar);
    
    // Back to top button
    document.getElementById('back-to-top').addEventListener('click', scrollToTop);
    
    // Advanced search
    document.getElementById('advanced-search-btn').addEventListener('click', toggleAdvancedSearch);
    
    // Search input
    document.getElementById('advanced-search').addEventListener('input', handleSearchInput);
    
    // Window scroll for back to top button
    window.addEventListener('scroll', handleScroll);
    
    // Price range slider
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', updatePriceValue);
    }
    
    // Cart checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
    
    // Wishlist clear button
    const clearWishlistBtn = document.getElementById('clear-wishlist-btn');
    if (clearWishlistBtn) {
        clearWishlistBtn.addEventListener('click', clearWishlist);
    }
}

// Toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    
    mobileMenu.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('active');
}

// Toggle mobile submenu
function toggleMobileSubmenu(button) {
    const submenu = button.nextElementSibling;
    const icon = button.querySelector('i');
    
    submenu.classList.toggle('active');
    icon.classList.toggle('rotate-180');
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(`${sectionId}-section`);
    if (selectedSection) {
        selectedSection.classList.add('active');
        currentSection = sectionId;
        
        // Load shop products if shop section is shown
        if (sectionId === 'shop') {
            loadShopProducts();
        }
        
        // Update active nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(sectionId)) {
                link.classList.add('active');
            }
        });
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
    }
}

// Toggle chatbot
function toggleChatbot() {
    const chatbotWindow = document.getElementById('chatbot-window');
    chatbotWindow.classList.toggle('hidden');
}

// Send chat message
function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const message = chatInput.value.trim();
    
    if (message) {
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'mb-4 text-right';
        userMessage.innerHTML = `<div class="bg-blue-600 text-white p-3 rounded-lg inline-block">${message}</div>`;
        chatMessages.appendChild(userMessage);
        
        // Clear input
        chatInput.value = '';
        
        // Add bot response after a delay
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'mb-4';
            botMessage.innerHTML = `<div class="bg-slate-700 text-white p-3 rounded-lg inline-block">Thank you for your message. Our team will get back to you soon.</div>`;
            chatMessages.appendChild(botMessage);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Here you would typically send the login data to your server
    console.log('Login attempt:', { email, password, rememberMe });
    
    // Show success notification
    showNotification('Login successful! Welcome back.', 'success');
    
    // Close login modal
    document.getElementById('login-modal').classList.add('hidden');
    
    // Reset form
    document.getElementById('login-form').reset();
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the contact data to your server
    console.log('Contact form submission:', { name, email, phone, subject, message });
    
    // Show success notification
    showNotification('Your message has been sent successfully! We will get back to you soon.', 'success');
    
    // Reset form
    document.getElementById('contact-form').reset();
}

// Handle newsletter form submission
function handleNewsletterSubmit(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('newsletter-email');
    if (!emailInput) return;
    
    const email = emailInput.value.trim();
    
    if (email) {
        // Here you would typically send the email to your server
        console.log('Newsletter subscription:', email);
        
        // Show success notification
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        
        // Close newsletter popup
        document.getElementById('newsletter-popup').classList.add('hidden');
        
        // Reset form
        emailInput.value = '';
    } else {
        // Show error notification
        showNotification('Please enter a valid email address.', 'error');
    }
}

// Toggle comparison sidebar
function toggleComparisonSidebar() {
    const comparisonSidebar = document.getElementById('comparison-sidebar');
    comparisonSidebar.classList.toggle('translate-x-full');
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Handle window scroll for back to top button
function handleScroll() {
    const backToTopButton = document.getElementById('back-to-top');
    
    if (window.pageYOffset > 300) {
        backToTopButton.classList.remove('opacity-0', 'invisible');
        backToTopButton.classList.add('opacity-100', 'visible');
    } else {
        backToTopButton.classList.add('opacity-0', 'invisible');
        backToTopButton.classList.remove('opacity-100', 'visible');
    }
}

// Toggle advanced search
function toggleAdvancedSearch() {
    const advancedSearchDropdown = document.getElementById('advanced-search-dropdown');
    advancedSearchDropdown.classList.toggle('hidden');
}

// Handle search input
function handleSearchInput() {
    const searchInput = document.getElementById('advanced-search');
    const searchSuggestions = document.getElementById('search-suggestions');
    
    if (searchInput.value.trim() !== '') {
        searchSuggestions.classList.remove('hidden');
    } else {
        searchSuggestions.classList.add('hidden');
    }
}

// Update price value
function updatePriceValue() {
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    
    if (priceRange && priceValue) {
        priceValue.textContent = `$${priceRange.value}`;
    }
}

// Load trending products
function loadTrendingProducts() {
    const trendingContainer = document.getElementById('trending-products-container');
    
    // Sample trending products data
    const trendingProducts = [
        {
            id: 1,
            name: 'Wireless Earbuds',
            price: 79.99,
            oldPrice: 99.99,
            image: 'images/download (7).jpg',
            rating: 4.5,
            reviews: 128
        },
        {
            id: 2,
            name: 'Smart Watch',
            price: 199.99,
            image: 'images/1pc Heart Rate Monitoring Smart Watch & 1pc Watchband.jpg',
            rating: 4.8,
            reviews: 86
        },
        {
            id: 3,
            name: 'Running Shoes',
            price: 89.99,
            oldPrice: 119.99,
            image: 'images/New Classic White Canvas Sneakers For Women, Casual Leather Shoes White    PU Leather     Sports & Outdoor Shoes, size features are_Bust_ ,Length_ ,Sleeve Length_.jpg',
            rating: 4.2,
            reviews: 64
        },
        {
            id: 4,
            name: 'Leather Backpack',
            price: 69.99,
            image: 'images/bag.jpg',
            rating: 4.7,
            reviews: 42
        }
    ];
    
    // Clear container
    trendingContainer.innerHTML = '';
    
    // Add products to container
    trendingProducts.forEach(product => {
        const productCard = createTrendingProductCard(product);
        trendingContainer.appendChild(productCard);
    });
}

// Create trending product card
function createTrendingProductCard(product) {
    const card = document.createElement('div');
    card.className = 'trending-product-card';
    
    const oldPriceHtml = product.oldPrice ? 
        `<span class="text-slate-500 line-through text-sm">$${product.oldPrice}</span>` : '';
    
    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.name}" class="trending-product-image">
            <div class="trending-badge">
                <i class="fas fa-fire"></i>
                <span>TRENDING</span>
            </div>
        </div>
        <div class="trending-product-info">
            <h3 class="trending-product-title">${product.name}</h3>
            <div class="trending-product-rating">
                ${generateRatingStars(product.rating)}
                <span>(${product.reviews})</span>
            </div>
            <div class="trending-product-price">
                ${oldPriceHtml}
                <span>$${product.price}</span>
            </div>
            <div class="trending-product-actions">
                <button onclick="addToCart(${product.id})" class="btn-cart">
                    <i class="fas fa-shopping-cart"></i>
                </button>
                <button onclick="addToWishlist(${product.id})" class="icon-button">
                    <i class="far fa-heart"></i>
                </button>
                <button onclick="addToComparison(${product.id})" class="icon-button">
                    <i class="fas fa-balance-scale"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Generate rating stars
function generateRatingStars(rating) {
    let starsHtml = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            starsHtml += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHtml += '<i class="far fa-star"></i>';
        }
    }
    
    return starsHtml;
}

// Load recently viewed products
function loadRecentlyViewedProducts() {
    const recentlyViewedContainer = document.getElementById('recently-viewed-container');
    
    // Sample recently viewed products data
    const recentlyViewedProducts = [
        {
            id: 5,
            name: 'Bluetooth Speaker',
            price: 59.99,
            image: 'images/5 Things To Consider Before Buying A Wireless Bluetooth Speaker.jpg',
            rating: 4.3,
            reviews: 56
        },
        {
            id: 6,
            name: 'Sunglasses',
            price: 49.99,
            image: 'images/download (9).jpg',
            rating: 4.6,
            reviews: 32
        },
        {
            id: 7,
            name: 'Fitness Tracker',
            price: 79.99,
            image: 'images/track your progress 📈.jpg',
            rating: 4.4,
            reviews: 48
        },
        {
            id: 8,
            name: 'Wireless Charger',
            price: 29.99,
            image: 'images/3 in 1 Wireless Charger Stand Pad For iPhone 15 14 13 12 X Max Foldable Fast Charging Station Dock.jpg',
            rating: 4.1,
            reviews: 24
        }
    ];
    
    // Clear container
    recentlyViewedContainer.innerHTML = '';
    
    // Add products to container
    recentlyViewedProducts.forEach(product => {
        const productCard = createRecentlyViewedCard(product);
        recentlyViewedContainer.appendChild(productCard);
    });
}

// Create recently viewed card
function createRecentlyViewedCard(product) {
    const card = document.createElement('div');
    card.className = 'recently-viewed-card';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="recently-viewed-image">
        <div class="p-4">
            <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
            <div class="flex items-center mb-3">
                <div class="flex text-yellow-400">
                    ${generateRatingStars(product.rating)}
                </div>
                <span class="text-slate-400 text-sm ml-2">(${product.reviews})</span>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-xl font-bold">$${product.price}</span>
                <button onclick="addToCart(${product.id})" class="btn-cart p-2 rounded-full">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Initialize countdown timers
function initializeCountdownTimers() {
    // Electronics countdown
    const electronicsDays = document.getElementById('electronics-days');
    const electronicsHours = document.getElementById('electronics-hours');
    const electronicsMinutes = document.getElementById('electronics-minutes');
    const electronicsSeconds = document.getElementById('electronics-seconds');
    
    // Fashion countdown
    const fashionDays = document.getElementById('fashion-days');
    const fashionHours = document.getElementById('fashion-hours');
    const fashionMinutes = document.getElementById('fashion-minutes');
    const fashionSeconds = document.getElementById('fashion-seconds');
    
    // Set target dates (2 days from now for electronics, 5 days for fashion)
    const electronicsTarget = new Date();
    electronicsTarget.setDate(electronicsTarget.getDate() + 2);
    
    const fashionTarget = new Date();
    fashionTarget.setDate(fashionTarget.getDate() + 5);
    
    // Update countdowns every second
    setInterval(() => {
        updateCountdown(electronicsTarget, electronicsDays, electronicsHours, electronicsMinutes, electronicsSeconds);
        updateCountdown(fashionTarget, fashionDays, fashionHours, fashionMinutes, fashionSeconds);
    }, 1000);
}

// Update countdown
function updateCountdown(targetDate, daysElement, hoursElement, minutesElement, secondsElement) {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;
    
    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
}

// Open quick view modal
function openQuickView(productId) {
    const quickViewModal = document.getElementById('quick-view-modal');
    const quickViewImage = document.getElementById('quick-view-image');
    const quickViewTitle = document.getElementById('quick-view-title');
    const quickViewRating = document.getElementById('quick-view-rating');
    const quickViewReviews = document.getElementById('quick-view-reviews');
    const quickViewPrice = document.getElementById('quick-view-price');
    const quickViewOldPrice = document.getElementById('quick-view-old-price');
    const quickViewDescription = document.getElementById('quick-view-description');
    
    // Get product details
    const product = getProductById(productId);
    if (!product) return;
    
    // Update modal content
    quickViewImage.src = product.image;
    quickViewTitle.textContent = product.name;
    quickViewRating.innerHTML = generateRatingStars(product.rating);
    quickViewReviews.textContent = `(${product.reviews} reviews)`;
    quickViewPrice.textContent = `$${product.price}`;
    quickViewOldPrice.textContent = product.oldPrice ? `$${product.oldPrice}` : '';
    quickViewDescription.textContent = `${product.name} is a high-quality product with excellent features and durability. Perfect for everyday use.`;
    
    // Show modal
    quickViewModal.classList.remove('hidden');
    
    // Add to recently viewed
    addToRecentlyViewed(product);
}

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Add to cart
function addToCart(productId) {
    // Check if product exists
    const product = getProductById(productId);
    if (!product) {
        showNotification('Product not found!', 'error');
        return;
    }
    
    // Check if product is already in cart
    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            id: productId,
            quantity: 1
        });
    }
    
    // Update UI
    updateCartBadge();
    updateCartSidebar();
    
    // Show success notification
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Save cart to localStorage
    saveCartToLocalStorage();
}

// Add to wishlist
function addToWishlist(productId) {
    // Check if product exists
    const product = getProductById(productId);
    if (!product) {
        showNotification('Product not found!', 'error');
        return;
    }
    
    // Check if product is already in wishlist
    const existingItem = wishlistItems.find(item => item.id === productId);
    
    if (!existingItem) {
        wishlistItems.push({
            id: productId
        });
        
        // Update UI
        updateWishlistBadge();
        updateWishlistSidebar();
        
        // Show success notification
        showNotification(`${product.name} added to wishlist!`, 'success');
        
        // Save wishlist to localStorage
        saveWishlistToLocalStorage();
    } else {
        showNotification(`${product.name} is already in your wishlist!`, 'info');
    }
}

// Add to comparison
function addToComparison(productId) {
    // Check if product is already in comparison
    const existingItem = comparisonItems.find(item => item.id === productId);
    
    if (!existingItem) {
        comparisonItems.push({
            id: productId
        });
        
        // Update comparison sidebar
        updateComparisonSidebar();
        
        // Show notification
        showNotification('Product added to comparison!', 'success');
    } else {
        // Show notification
        showNotification('Product is already in comparison!', 'info');
    }
}

// Add to recently viewed
function addToRecentlyViewed(product) {
    // Check if product is already in recently viewed
    const existingIndex = recentlyViewed.findIndex(item => item.id === product.id);
    
    if (existingIndex !== -1) {
        // Remove existing entry
        recentlyViewed.splice(existingIndex, 1);
    }
    
    // Add to beginning of array
    recentlyViewed.unshift(product);
    
    // Keep only the last 4 items
    if (recentlyViewed.length > 4) {
        recentlyViewed = recentlyViewed.slice(0, 4);
    }
    
    // Update recently viewed section if visible
    if (currentSection === 'home') {
        loadRecentlyViewedProducts();
    }
}

// Update cart badge
function updateCartBadge() {
    const cartBadges = document.querySelectorAll('.badge');
    
    cartBadges.forEach(badge => {
        if (badge.parentElement.querySelector('.fa-shopping-cart')) {
            badge.textContent = cartItems.reduce((total, item) => total + item.quantity, 0);
        }
    });
}

// Update wishlist badge
function updateWishlistBadge() {
    const wishlistBadges = document.querySelectorAll('.badge');
    
    wishlistBadges.forEach(badge => {
        if (badge.parentElement.querySelector('.fa-heart')) {
            badge.textContent = wishlistItems.length;
        }
    });
}

// Toggle cart sidebar
function toggleCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.classList.toggle('translate-x-full');
    updateCartSidebar();
}

// Toggle wishlist sidebar
function toggleWishlistSidebar() {
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    wishlistSidebar.classList.toggle('translate-x-full');
    updateWishlistSidebar();
}

// Update cart sidebar
function updateCartSidebar() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartEmptyMessage = document.getElementById('cart-empty-message');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItemsContainer || !cartTotal) return;
    
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '';
        if (cartEmptyMessage) cartEmptyMessage.classList.remove('hidden');
        if (checkoutBtn) checkoutBtn.disabled = true;
        cartTotal.textContent = '$0.00';
        return;
    }
    
    if (cartEmptyMessage) cartEmptyMessage.classList.add('hidden');
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cartItems.forEach(item => {
        const product = getProductById(item.id);
        if (product) {
            const itemTotal = product.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${product.name}</h4>
                    <div class="cart-item-price">$${product.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button onclick="updateCartItemQuantity(${item.id}, -1)">-</button>
                        <input type="number" value="${item.quantity}" min="1" readonly>
                        <button onclick="updateCartItemQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        }
    });
    
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update wishlist sidebar
function updateWishlistSidebar() {
    const wishlistItemsContainer = document.getElementById('wishlist-items');
    const wishlistEmptyMessage = document.getElementById('wishlist-empty-message');
    const clearWishlistBtn = document.getElementById('clear-wishlist-btn');
    
    if (!wishlistItemsContainer) return;
    
    if (wishlistItems.length === 0) {
        wishlistItemsContainer.innerHTML = '';
        if (wishlistEmptyMessage) wishlistEmptyMessage.classList.remove('hidden');
        if (clearWishlistBtn) clearWishlistBtn.disabled = true;
        return;
    }
    
    if (wishlistEmptyMessage) wishlistEmptyMessage.classList.add('hidden');
    if (clearWishlistBtn) clearWishlistBtn.disabled = false;
    
    wishlistItemsContainer.innerHTML = '';
    
    wishlistItems.forEach(item => {
        const product = getProductById(item.id);
        if (product) {
            const wishlistItem = document.createElement('div');
            wishlistItem.className = 'wishlist-item';
            wishlistItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="wishlist-item-image">
                <div class="wishlist-item-details">
                    <h4 class="wishlist-item-name">${product.name}</h4>
                    <div class="wishlist-item-price">$${product.price.toFixed(2)}</div>
                    <button onclick="addToCart(${product.id})" class="btn-cart mt-2">
                        <i class="fas fa-shopping-cart mr-1"></i> Add to Cart
                    </button>
                </div>
                <div class="wishlist-item-remove" onclick="removeFromWishlist(${item.id})">
                    <i class="fas fa-heart"></i>
                </div>
            `;
            wishlistItemsContainer.appendChild(wishlistItem);
        }
    });
}

// Update cart item quantity
function updateCartItemQuantity(productId, change) {
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartBadge();
            updateCartSidebar();
            saveCartToLocalStorage();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    cartItems = cartItems.filter(item => item.id !== productId);
    
    // Update UI
    updateCartBadge();
    updateCartSidebar();
    
    // Show notification
    showNotification(`${product.name} removed from cart!`, 'info');
    
    // Save cart to localStorage
    saveCartToLocalStorage();
}

// Remove from wishlist
function removeFromWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    wishlistItems = wishlistItems.filter(item => item.id !== productId);
    
    // Update UI
    updateWishlistBadge();
    updateWishlistSidebar();
    
    // Show notification
    showNotification(`${product.name} removed from wishlist!`, 'info');
    
    // Save wishlist to localStorage
    saveWishlistToLocalStorage();
}

// Toggle notify form
function toggleNotifyForm(button) {
    const notifyForm = button.nextElementSibling;
    notifyForm.classList.toggle('active');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let icon = '';
    if (type === 'success') {
        icon = '<i class="fas fa-check-circle"></i>';
    } else if (type === 'error') {
        icon = '<i class="fas fa-exclamation-circle"></i>';
    } else {
        icon = '<i class="fas fa-info-circle"></i>';
    }
    
    notification.innerHTML = `
        <div class="notification-content">
            ${icon}
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Proceed to checkout
function proceedToCheckout() {
    if (cartItems.length === 0) {
        showNotification('Your cart is empty. Add items before checkout.', 'error');
        return;
    }
    
    // Here you would typically redirect to a checkout page
    console.log('Proceeding to checkout with items:', cartItems);
    showNotification('Redirecting to checkout...', 'success');
    
    // In a real application, you would redirect to a checkout page
    // window.location.href = '/checkout';
}

// Clear wishlist
function clearWishlist() {
    if (wishlistItems.length === 0) {
        showNotification('Your wishlist is already empty.', 'info');
        return;
    }
    
    wishlistItems = [];
    updateWishlistBadge();
    updateWishlistSidebar();
    saveWishlistToLocalStorage();
    showNotification('Wishlist cleared successfully.', 'success');
}

// Save cart to localStorage
function saveCartToLocalStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

// Load cart from localStorage
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
        updateCartBadge();
    }
}

// Save wishlist to localStorage
function saveWishlistToLocalStorage() {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
}

// Load wishlist from localStorage
function loadWishlistFromLocalStorage() {
    const savedWishlist = localStorage.getItem('wishlistItems');
    if (savedWishlist) {
        wishlistItems = JSON.parse(savedWishlist);
        updateWishlistBadge();
    }
}

// Change language
function changeLanguage(language) {
    console.log('Language changed to:', language);
    showNotification(`Language changed to ${language}`, 'info');
}

// Change currency
function changeCurrency(currency) {
    console.log('Currency changed to:', currency);
    showNotification(`Currency changed to ${currency}`, 'info');
}

// Toggle FAQ
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// Filter products
function filterProducts() {
    console.log('Filtering products...');
    // This would typically filter products based on selected categories, price range, etc.
    showNotification('Products filtered!', 'info');
}

// Filter by tag
function filterByTag(tag) {
    console.log('Filtering by tag:', tag);
    showNotification(`Products filtered by ${tag}!`, 'info');
}

// Sort products
function sortProducts() {
    const sortSelect = document.getElementById('sort-select');
    console.log('Sorting products by:', sortSelect.value);
    showNotification(`Products sorted by ${sortSelect.value}!`, 'info');
}

// Load shop products
function loadShopProducts() {
    const productsContainer = document.getElementById('products-container');
    
    // Clear container
    productsContainer.innerHTML = '';
    
    // Add products to container
    products.forEach(product => {
        const productCard = createShopProductCard(product);
        productsContainer.appendChild(productCard);
    });
    
    // Update product count
    document.getElementById('product-count').textContent = `1-${products.length}`;
}

// Create shop product card
function createShopProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card rounded-lg overflow-hidden shadow-lg';
    
    const oldPriceHtml = product.oldPrice ? 
        `<span class="text-slate-500 line-through text-sm">$${product.oldPrice}</span>` : '';
    
    const stockIndicator = product.inStock ? 
        `<div class="stock-indicator in-stock mb-3">
            <div class="stock-dot"></div>
            <span>In Stock</span>
        </div>` :
        `<div class="stock-indicator out-of-stock mb-3">
            <div class="stock-dot"></div>
            <span>Out of Stock</span>
        </div>`;
    
    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
            <div class="absolute inset-0 flex items-center justify-center">
                <div>
                    <button onclick="openQuickView(${product.id})" class="bg-white text-slate-900 px-4 py-2 rounded-lg mr-2 hover:bg-slate-100 transition">
                        Quick View
                    </button>
                    <button onclick="addToWishlist(${product.id})" class="bg-white text-slate-900 w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition">
                        <i class="far fa-heart"></i>
                    </button>
                    <button onclick="addToComparison(${product.id})" class="bg-white text-slate-900 w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition ml-2">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
        </div>
        <div class="p-6">
            <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
            <div class="flex items-center mb-3">
                <div class="flex text-yellow-400">
                    ${generateRatingStars(product.rating)}
                </div>
                <span class="text-slate-400 text-sm ml-2">(${product.reviews})</span>
            </div>
            
            ${stockIndicator}
            
            <div class="flex justify-between items-center">
                <div>
                    ${oldPriceHtml}
                    <span class="text-xl font-bold">$${product.price}</span>
                </div>
                <button onclick="addToCart(${product.id})" class="btn-cart p-2 rounded-full">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Add this to your existing script.js file

// Login modal responsive handling
function adjustLoginModal() {
    const loginModal = document.getElementById('login-modal');
    const modalContent = loginModal.querySelector('.bg-slate-800');
    
    // Close modal when clicking outside on mobile
    if (window.innerWidth <= 768) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                loginModal.classList.add('hidden');
            }
        });
    }
}

// Call this function when the page loads and when the window is resized
document.addEventListener('DOMContentLoaded', adjustLoginModal);
window.addEventListener('resize', adjustLoginModal);

// Update the existing login button event listener
document.getElementById('login-btn').addEventListener('click', () => {
    const loginModal = document.getElementById('login-modal');
    loginModal.classList.remove('hidden');
    
    // Adjust modal for mobile
    if (window.innerWidth <= 768) {
        const modalContent = loginModal.querySelector('.bg-slate-800');
        modalContent.style.marginTop = '2rem';
        modalContent.style.maxHeight = '90vh';
        modalContent.style.overflowY = 'auto';
    }
});

// Update the close button event listener
document.getElementById('close-login').addEventListener('click', () => {
    const loginModal = document.getElementById('login-modal');
    loginModal.classList.add('hidden');
    
    // Reset modal styles
    const modalContent = loginModal.querySelector('.bg-slate-800');
    modalContent.style.marginTop = '';
    modalContent.style.maxHeight = '';
    modalContent.style.overflowY = '';
});


// Add this to your existing script.js file

// Contact page responsive enhancements
function enhanceContactPage() {
    // Adjust map height based on screen size
    const contactMap = document.querySelector('.contact-map');
    if (contactMap) {
        function adjustMapHeight() {
            if (window.innerWidth <= 480) {
                contactMap.style.height = '200px';
            } else if (window.innerWidth <= 768) {
                contactMap.style.height = '250px';
            } else {
                contactMap.style.height = '300px';
            }
        }
        
        adjustMapHeight();
        window.addEventListener('resize', adjustMapHeight);
    }
    
    // Add touch-friendly interactions for mobile
    if (window.innerWidth <= 768) {
        // Make contact cards more touch-friendly
        const contactCards = document.querySelectorAll('.contact-info-card');
        contactCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'translateY(-3px)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'translateY(0)';
            });
        });
        
        // Optimize form for mobile
        const formInputs = document.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            // Increase touch target size
            input.style.minHeight = '44px';
            
            // Add mobile keyboard optimizations
            if (input.type === 'email') {
                input.setAttribute('inputmode', 'email');
            } else if (input.type === 'tel') {
                input.setAttribute('inputmode', 'tel');
            }
        });
    }
}

// Initialize contact page enhancements when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the contact page
    if (document.getElementById('contact-section')) {
        enhanceContactPage();
    }
});

// Handle form submission with mobile feedback
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Show loading state on mobile
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    if (window.innerWidth <= 768) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
        submitBtn.disabled = true;
    }
    
    // Simulate form submission
    setTimeout(() => {
        console.log('Contact form submission:', { name, email, phone, subject, message });
        
        // Show success notification
        showNotification('Your message has been sent successfully! We will get back to you soon.', 'success');
        
        // Reset form
        event.target.reset();
        
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Scroll to top on mobile after submission
        if (window.innerWidth <= 768) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }, 1500);
}


// Add these functions to your existing script.js file

// Initialize filters when shop section loads
function initializeFilters() {
    // Set up category filters
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });
    
    // Set up price range filter
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', () => {
            updatePriceValue();
            filterProducts();
        });
    }
    
    // Set up rating filters
    const ratingCheckboxes = document.querySelectorAll('input[data-rating]');
    ratingCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });
    
    // Set up tag filters
    const tagButtons = document.querySelectorAll('.tag-item');
    tagButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterByTag(button.textContent);
        });
    });
}

// Enhanced filter products function with better UI feedback
function filterProducts() {
    const productsContainer = document.getElementById('products-container');
    const productCount = document.getElementById('product-count');
    const noProductsMessage = document.getElementById('no-products');
    const loadingIndicator = document.getElementById('loading-indicator');
    
    // Show loading indicator
    loadingIndicator.classList.remove('hidden');
    
    // Get selected categories
    const selectedCategories = [];
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox:checked');
    categoryCheckboxes.forEach(checkbox => {
        selectedCategories.push(checkbox.id);
    });
    
    // Get price range
    const priceRange = document.getElementById('price-range');
    const maxPrice = parseInt(priceRange.value);
    
    // Get selected ratings
    const selectedRatings = [];
    const ratingCheckboxes = document.querySelectorAll('input[data-rating]:checked');
    ratingCheckboxes.forEach(checkbox => {
        selectedRatings.push(parseInt(checkbox.dataset.rating));
    });
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        // Filter products
        let filteredProducts = products.filter(product => {
            // Category filter
            if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
                return false;
            }
            
            // Price filter
            if (product.price > maxPrice) {
                return false;
            }
            
            // Rating filter
            if (selectedRatings.length > 0 && !selectedRatings.includes(Math.floor(product.rating))) {
                return false;
            }
            
            return true;
        });
        
        // Clear container
        productsContainer.innerHTML = '';
        
        // Hide loading indicator
        loadingIndicator.classList.add('hidden');
        
        // Show products or no products message
        if (filteredProducts.length === 0) {
            noProductsMessage.classList.remove('hidden');
            productCount.textContent = '0 of 96';
        } else {
            noProductsMessage.classList.add('hidden');
            productCount.textContent = `1-${filteredProducts.length} of 96`;
            
            // Add filtered products to container
            filteredProducts.forEach(product => {
                const productCard = createShopProductCard(product);
                productsContainer.appendChild(productCard);
            });
        }
        
        // Update active filter indicators
        updateFilterIndicators(selectedCategories, maxPrice, selectedRatings);
        
        // Scroll to top of products section
        productsContainer.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Enhanced update filter indicators with better styling
function updateFilterIndicators(categories, maxPrice, ratings) {
    // Clear previous indicators
    const existingIndicators = document.querySelectorAll('.filter-indicator');
    existingIndicators.forEach(indicator => indicator.remove());
    
    const filterSection = document.querySelector('.filter-section');
    if (!filterSection) return;
    
    // Create container for indicators
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'flex flex-wrap gap-2 mb-4 p-3 bg-slate-700 rounded-lg';
    
    // Add title for active filters
    if (categories.length > 0 || maxPrice < 500 || ratings.length > 0) {
        const title = document.createElement('div');
        title.className = 'w-full text-sm font-semibold text-slate-300 mb-2';
        title.textContent = 'Active Filters:';
        indicatorsContainer.appendChild(title);
    }
    
    // Add category indicators
    categories.forEach(category => {
        const indicator = document.createElement('span');
        indicator.className = 'filter-indicator bg-blue-600 text-white text-xs px-3 py-1 rounded-full flex items-center';
        indicator.innerHTML = `${category.charAt(0).toUpperCase() + category.slice(1)} <i class="fas fa-times ml-2 cursor-pointer" onclick="removeCategoryFilter('${category}')"></i>`;
        indicatorsContainer.appendChild(indicator);
    });
    
    // Add price indicator
    if (maxPrice < 500) {
        const indicator = document.createElement('span');
        indicator.className = 'filter-indicator bg-green-600 text-white text-xs px-3 py-1 rounded-full flex items-center';
        indicator.innerHTML = `Price: Under $${maxPrice} <i class="fas fa-times ml-2 cursor-pointer" onclick="removePriceFilter()"></i>`;
        indicatorsContainer.appendChild(indicator);
    }
    
    // Add rating indicators
    ratings.forEach(rating => {
        const indicator = document.createElement('span');
        indicator.className = 'filter-indicator bg-yellow-600 text-white text-xs px-3 py-1 rounded-full flex items-center';
        indicator.innerHTML = `${rating}+ Stars <i class="fas fa-times ml-2 cursor-pointer" onclick="removeRatingFilter(${rating})"></i>`;
        indicatorsContainer.appendChild(indicator);
    });
    
    // Add clear all button if there are filters
    if (categories.length > 0 || maxPrice < 500 || ratings.length > 0) {
        const clearButton = document.createElement('button');
        clearButton.className = 'filter-indicator bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-full flex items-center';
        clearButton.innerHTML = '<i class="fas fa-trash-alt mr-1"></i> Clear All';
        clearButton.onclick = clearAllFilters;
        indicatorsContainer.appendChild(clearButton);
    }
    
    // Insert indicators at the top of the filter section
    filterSection.insertBefore(indicatorsContainer, filterSection.firstChild);
}

// Enhanced filter by tag with better UI feedback
function filterByTag(tag) {
    // Convert tag to lowercase for comparison
    const tagLower = tag.toLowerCase();
    
    // Show loading indicator
    const loadingIndicator = document.getElementById('loading-indicator');
    loadingIndicator.classList.remove('hidden');
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        // Filter products based on tag
        const filteredProducts = products.filter(product => {
            // Check if product name or category contains the tag
            return (
                product.name.toLowerCase().includes(tagLower) ||
                product.category.toLowerCase().includes(tagLower)
            );
        });
        
        // Update products container
        const productsContainer = document.getElementById('products-container');
        const productCount = document.getElementById('product-count');
        const noProductsMessage = document.getElementById('no-products');
        
        productsContainer.innerHTML = '';
        
        // Hide loading indicator
        loadingIndicator.classList.add('hidden');
        
        if (filteredProducts.length === 0) {
            noProductsMessage.classList.remove('hidden');
            productCount.textContent = '0 of 96';
        } else {
            noProductsMessage.classList.add('hidden');
            productCount.textContent = `1-${filteredProducts.length} of 96`;
            
            filteredProducts.forEach(product => {
                const productCard = createShopProductCard(product);
                productsContainer.appendChild(productCard);
            });
        }
        
        // Show notification with tag name
        showNotification(`Showing products for "${tag}"`, 'info');
        
        // Scroll to top of products section
        productsContainer.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Update the existing loadShopProducts function
function loadShopProducts() {
    const productsContainer = document.getElementById('products-container');
    const loadingIndicator = document.getElementById('loading-indicator');
    
    // Show loading indicator
    loadingIndicator.classList.remove('hidden');
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        // Clear container
        productsContainer.innerHTML = '';
        
        // Add products to container
        products.forEach(product => {
            const productCard = createShopProductCard(product);
            productsContainer.appendChild(productCard);
        });
        
        // Update product count
        document.getElementById('product-count').textContent = `1-${products.length}`;
        
        // Hide loading indicator
        loadingIndicator.classList.add('hidden');
        
        // Initialize filters
        initializeFilters();
        
        // Initialize price value display
        updatePriceValue();
    }, 500);
}

// Update the existing showSection function to initialize filters when shop section is shown
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(`${sectionId}-section`);
    if (selectedSection) {
        selectedSection.classList.add('active');
        currentSection = sectionId;
        
        // Load shop products if shop section is shown
        if (sectionId === 'shop') {
            loadShopProducts();
        }
        
        // Update active nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(sectionId)) {
                link.classList.add('active');
            }
        });
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
    }
}