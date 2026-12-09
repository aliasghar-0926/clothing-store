// ==========================================
// 1. GLOBAL VARIABLES & CART STATE (WITH LOCAL STORAGE)
// ==========================================
let currentBaseData = [];
// Cart aur Wishlist ko ab Local Storage se load karenge
let cart = JSON.parse(localStorage.getItem('styleloom_cart')) || []; 
let wishlist = JSON.parse(localStorage.getItem('styleloom_wishlist')) || []; 
let currentSelectedSize = ''; 

function saveCartToStorage() {
    localStorage.setItem('styleloom_cart', JSON.stringify(cart));
    updateCartBadges();
}

function saveWishlistToStorage() {
    localStorage.setItem('styleloom_wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar && overlay) {
        if (sidebar.classList.contains('-translate-x-full')) {
            sidebar.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden');
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
        } else {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => {
                overlay.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }
}

// ==========================================
// 2. WISHLIST DRAWER LOGIC (NEW ❤️)
// ==========================================

function injectWishlistDrawer() {
    const html = `
    <div id="wishlist-overlay" class="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[200] hidden opacity-0 transition-opacity duration-300" onclick="toggleWishlistDrawer()"></div>
    <div id="wishlist-drawer" class="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[250] transform translate-x-full transition-transform duration-500 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] flex flex-col">
        <div class="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 class="text-xl font-black uppercase tracking-widest flex items-center gap-3"><i class="fa-solid fa-heart text-red-500"></i> Saved Items (<span id="wishlist-count">0</span>)</h2>
            <button onclick="toggleWishlistDrawer()" class="text-2xl text-gray-400 hover:text-red-500 transition-colors transform hover:rotate-90 duration-300"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div id="wishlist-items-container" class="flex-1 overflow-y-auto p-6 flex flex-col gap-5 hide-scrollbar">
            <!-- Items injected here -->
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
}

function toggleWishlistDrawer() {
    const drawer = document.getElementById('wishlist-drawer');
    const overlay = document.getElementById('wishlist-overlay');
    if (drawer && overlay) {
        if (drawer.classList.contains('translate-x-full')) {
            drawer.classList.remove('translate-x-full');
            overlay.classList.remove('hidden');
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
            renderWishlistItems();
        } else {
            drawer.classList.add('translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => {
                overlay.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }
}

function toggleWishlistItem(event, productId) {
    event.stopPropagation(); // Button dabane par page change na ho
    
    const index = wishlist.findIndex(item => item.id === productId);
    if(index > -1) {
        // Agar pehle se hai tou nikal do
        wishlist.splice(index, 1);
        showPopupMessage("Item removed from Wishlist", "error");
    } else {
        // Agar nahi hai tou daal do
        const product = productsData.find(p => p.id === productId);
        if(product) {
            wishlist.push(product);
            showPopupMessage("Item Saved to Wishlist ❤️", "success");
        }
    }
    
    saveWishlistToStorage();
    
    // Cards ko live update karo taake dil laal ho jaye
    if(document.getElementById('products-container')) renderHomeProducts();
    if(document.getElementById('shop-products-container')) applyFilters();
    if(document.getElementById('product-details-container')) initProductDetails();
    if(!document.getElementById('wishlist-drawer').classList.contains('translate-x-full')) renderWishlistItems();
}

function updateWishlistCount() {
    const countEl = document.getElementById('wishlist-count');
    if(countEl) countEl.innerText = wishlist.length;
}

function renderWishlistItems() {
    const container = document.getElementById('wishlist-items-container');
    if(!container) return;
    
    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center opacity-50 pt-10">
                <i class="fa-regular fa-heart text-6xl text-gray-300 mb-6"></i>
                <p class="font-black uppercase tracking-widest text-sm text-gray-500 text-center">No saved items yet.</p>
                <button onclick="toggleWishlistDrawer()" class="mt-6 border-b-2 border-gray-400 hover:border-red-500 hover:text-red-500 pb-1 text-xs font-bold transition-colors">EXPLORE PRODUCTS</button>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.map(item => `
        <div class="flex gap-4 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm relative group">
            <button onclick="toggleWishlistItem(event, ${item.id})" class="absolute -top-2 -right-2 w-7 h-7 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-500 hover:text-white" title="Remove"><i class="fa-solid fa-xmark"></i></button>
            
            <div class="w-20 h-24 rounded-xl bg-gray-100 overflow-hidden shrink-0 cursor-pointer" onclick="window.location.href='product.html?id=${item.id}'">
                <img src="${item.img}" class="w-full h-full object-cover object-top hover:scale-110 transition-transform">
            </div>
            
            <div class="flex flex-col justify-between flex-1 py-1">
                <div>
                    <h4 class="text-xs font-black text-gray-900 uppercase tracking-tight line-clamp-1 cursor-pointer hover:text-accent transition-colors" onclick="window.location.href='product.html?id=${item.id}'">${item.name}</h4>
                    <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">${item.brand} | ${item.category}</span>
                </div>
                
                <div class="flex items-center justify-between mt-2">
                    <span class="text-sm font-black text-gray-900">Rs. ${item.price.toLocaleString()}</span>
                    <button onclick="addToCart(${item.id}); toggleWishlistDrawer();" class="bg-gray-100 hover:bg-accent hover:text-white text-gray-900 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-colors">
                        Add to Bag
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================
// 3. CART DRAWER LOGIC 
// ==========================================

function injectCartDrawer() {
    const cartHTML = `
    <div id="cart-overlay" class="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[200] hidden opacity-0 transition-opacity duration-300" onclick="toggleCart()"></div>
    <div id="cart-drawer" class="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[250] transform translate-x-full transition-transform duration-500 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] flex flex-col">
        <div class="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 class="text-xl font-black uppercase tracking-widest flex items-center gap-3"><i class="fa-solid fa-bag-shopping text-accent"></i> Your Bag (<span id="cart-drawer-count">0</span>)</h2>
            <button onclick="toggleCart()" class="text-2xl text-gray-400 hover:text-red-500 transition-colors transform hover:rotate-90 duration-300"><i class="fa-solid fa-xmark"></i></button>
        </div>
        
        <div id="cart-items-container" class="flex-1 overflow-y-auto p-6 flex flex-col gap-6 hide-scrollbar">
            <div class="h-full flex flex-col items-center justify-center opacity-50">
                <i class="fa-solid fa-cart-arrow-down text-6xl text-gray-300 mb-4"></i>
                <p class="font-bold uppercase tracking-widest text-sm text-gray-500">Your bag is empty</p>
            </div>
        </div>

        <div class="p-6 border-t border-gray-100 bg-gray-50 flex flex-col gap-5">
            <div class="flex justify-between items-center text-sm font-bold text-gray-500 uppercase tracking-widest">
                <span>Subtotal</span>
                <span id="cart-subtotal" class="text-2xl font-black text-gray-900">Rs. 0</span>
            </div>
            <p class="text-[10px] text-gray-400 font-medium text-center leading-relaxed">Taxes and shipping calculated at checkout. Free shipping on orders over Rs. 5000.</p>
            <button onclick="window.location.href='checkout.html'" class="w-full bg-accent hover:bg-indigo-700 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs md:text-sm shadow-[0_10px_30px_rgba(79,70,229,0.3)] hover:shadow-[0_15px_40px_rgba(79,70,229,0.4)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                Proceed to Checkout <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', cartHTML);
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && overlay) {
        if (drawer.classList.contains('translate-x-full')) {
            drawer.classList.remove('translate-x-full');
            overlay.classList.remove('hidden');
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
            renderCartItems(); 
        } else {
            drawer.classList.add('translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => {
                overlay.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }
}

function addToCart(productId, size = null) {
    const product = productsData.find(p => p.id === productId);
    if(!product) return;

    const finalSize = size || product.sizes[0]; 
    const cartItemId = `${product.id}-${finalSize}`; 

    const existingItem = cart.find(item => item.cartItemId === cartItemId);
    if(existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1, selectedSize: finalSize, cartItemId: cartItemId });
    }
    
    saveCartToStorage(); 
    showPopupMessage("Item added to your bag! 🛍️", "success");
    
    const drawer = document.getElementById('cart-drawer');
    if(drawer && drawer.classList.contains('translate-x-full')) {
        toggleCart();
    } else {
        renderCartItems(); 
    }
}

function updateCartQuantity(cartItemId, action) {
    const itemIndex = cart.findIndex(item => item.cartItemId === cartItemId);
    if (itemIndex > -1) {
        if (action === 'increase') {
            cart[itemIndex].quantity += 1;
        } else if (action === 'decrease') {
            cart[itemIndex].quantity -= 1;
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1); 
            }
        }
        saveCartToStorage(); 
        renderCartItems();
        
        if(document.getElementById('checkout-items-container')) {
            initCheckoutPage();
        }
    }
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    saveCartToStorage(); 
    renderCartItems();
    
    if(document.getElementById('checkout-items-container')) {
        initCheckoutPage();
    }
}

function updateCartBadges() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const badgeDesktop = document.getElementById('cart-badge-desktop');
    const badgeMobile = document.getElementById('cart-badge-mobile');
    const drawerCount = document.getElementById('cart-drawer-count');
    
    if(badgeDesktop) {
        badgeDesktop.innerText = totalItems;
        badgeDesktop.classList.add('scale-150');
        setTimeout(() => badgeDesktop.classList.remove('scale-150'), 200);
    }
    if(badgeMobile) {
        badgeMobile.innerText = totalItems;
        badgeMobile.classList.add('scale-150');
        setTimeout(() => badgeMobile.classList.remove('scale-150'), 200);
    }
    if(drawerCount) {
        drawerCount.innerText = totalItems;
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    if(!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center opacity-50 pt-20">
                <i class="fa-solid fa-cart-arrow-down text-6xl text-gray-300 mb-6"></i>
                <p class="font-black uppercase tracking-widest text-sm text-gray-500">Your bag is empty</p>
                <button onclick="toggleCart()" class="mt-6 border-b-2 border-gray-400 hover:border-accent hover:text-accent pb-1 text-xs font-bold transition-colors">CONTINUE SHOPPING</button>
            </div>
        `;
        subtotalEl.innerText = "Rs. 0";
        return;
    }

    let subtotal = 0;
    container.innerHTML = cart.map(item => {
        subtotal += (item.price * item.quantity);
        return `
        <div class="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm relative group">
            <button onclick="removeFromCart('${item.cartItemId}')" class="absolute -top-2 -right-2 w-7 h-7 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-500 hover:text-white"><i class="fa-solid fa-xmark"></i></button>
            
            <div class="w-20 h-24 rounded-xl bg-gray-100 overflow-hidden shrink-0 cursor-pointer" onclick="window.location.href='product.html?id=${item.id}'">
                <img src="${item.img}" class="w-full h-full object-cover object-top hover:scale-110 transition-transform">
            </div>
            
            <div class="flex flex-col justify-between flex-1 py-1">
                <div>
                    <h4 class="text-xs font-black text-gray-900 uppercase tracking-tight line-clamp-1 pr-4 cursor-pointer hover:text-accent transition-colors" onclick="window.location.href='product.html?id=${item.id}'">${item.name}</h4>
                    <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">${item.color} | Size: ${item.selectedSize}</span>
                </div>
                
                <div class="flex items-end justify-between mt-2">
                    <span class="text-sm font-black text-accent">Rs. ${(item.price * item.quantity).toLocaleString()}</span>
                    <div class="flex items-center bg-gray-50 rounded-lg border border-gray-200">
                        <button onclick="updateCartQuantity('${item.cartItemId}', 'decrease')" class="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-accent transition-colors"><i class="fa-solid fa-minus text-[10px]"></i></button>
                        <span class="w-6 text-center text-xs font-black text-gray-900">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.cartItemId}', 'increase')" class="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-accent transition-colors"><i class="fa-solid fa-plus text-[10px]"></i></button>
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join('');

    subtotalEl.innerText = "Rs. " + subtotal.toLocaleString();
}

// ==========================================
// 4. SEARCH LOGIC
// ==========================================

function injectMobileSearchOverlay() {
    const searchHTML = `
    <div id="search-overlay" class="fixed inset-0 bg-white/95 backdrop-blur-3xl z-[150] flex flex-col transition-all duration-500 opacity-0 pointer-events-none scale-105 lg:hidden">
        <div class="w-full border-b border-gray-100 bg-white">
            <div class="max-w-[1000px] mx-auto px-4 py-4 md:py-6 flex items-center gap-3 md:gap-4">
                
                <!-- Search Icon -->
                <i class="fa-solid fa-magnifying-glass text-xl md:text-2xl text-accent shrink-0"></i>
                
                <!-- Input Field (min-w-0 added) -->
                <input type="text" id="mobile-search-input" autocomplete="off" placeholder="Search..." class="flex-1 min-w-0 w-full bg-transparent text-xl md:text-2xl font-black tracking-tighter text-gray-900 placeholder-gray-300 focus:outline-none uppercase">
                
                <!-- Close Button (shrink-0 added) -->
                <button onclick="toggleMobileSearch()" class="w-10 h-10 md:w-12 md:h-12 shrink-0 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors">
                    <i class="fa-solid fa-xmark text-lg md:text-xl"></i>
                </button>

            </div>
        </div>
        <div class="flex-1 overflow-y-auto py-10 px-4 w-full">
            <div id="mobile-search-results" class="grid grid-cols-2 gap-4">
                <div class="col-span-full text-center py-20 opacity-50">
                    <i class="fa-solid fa-bolt text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-xl font-black uppercase tracking-widest text-gray-400">Type something</h3>
                </div>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', searchHTML);
}

function toggleMobileSearch() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('mobile-search-input');
    if (overlay.classList.contains('opacity-0')) {
        overlay.classList.remove('opacity-0', 'pointer-events-none', 'scale-105');
        document.body.style.overflow = 'hidden';
        setTimeout(() => input.focus(), 300);
    } else {
        overlay.classList.add('opacity-0', 'pointer-events-none', 'scale-105');
        document.body.style.overflow = 'auto';
    }
}

function toggleDesktopSearch() {
    const input = document.getElementById('desktop-search-input');
    const dropdown = document.getElementById('desktop-search-dropdown');
    if (input.classList.contains('w-0')) {
        input.classList.remove('w-0', 'px-0', 'opacity-0');
        input.classList.add('w-64', 'px-5', 'opacity-100');
        setTimeout(() => input.focus(), 300);
    } else {
        input.classList.add('w-0', 'px-0', 'opacity-0');
        input.classList.remove('w-64', 'px-5', 'opacity-100');
        dropdown.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
        input.value = ''; 
    }
}

function getSearchResults(query) {
    if (!query) return [];
    return productsData.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) || 
        p.subCategory.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query)
    );
}

function handleMobileSearch(event) {
    const query = event.target.value.toLowerCase().trim();
    const resultsContainer = document.getElementById('mobile-search-results');
    if (query.length === 0) {
        resultsContainer.innerHTML = `<div class="col-span-full text-center py-20 opacity-50"><i class="fa-solid fa-bolt text-6xl text-gray-300 mb-4"></i><h3 class="text-xl font-black uppercase tracking-widest text-gray-400">Type something</h3></div>`;
        return;
    }
    const filtered = getSearchResults(query);
    if (filtered.length === 0) {
        resultsContainer.innerHTML = `<div class="col-span-full text-center py-20"><i class="fa-solid fa-face-frown text-5xl text-gray-300 mb-4"></i><h3 class="text-lg font-black uppercase tracking-widest text-gray-400">No results found</h3></div>`;
        return;
    }
    resultsContainer.innerHTML = filtered.map(prod => `
        <div class="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer" onclick="window.location.href='product.html?id=${prod.id}'">
            <div class="w-full aspect-[3/4] bg-gray-100 overflow-hidden relative">
                <img src="${prod.img}" class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700">
            </div>
            <div class="p-3">
                <span class="text-[9px] font-black text-accent uppercase tracking-widest block mb-1">${prod.brand}</span>
                <h4 class="font-black text-gray-900 uppercase tracking-tighter text-xs line-clamp-1">${prod.name}</h4>
                <div class="mt-2 text-sm font-black text-gray-900">Rs. ${prod.price.toLocaleString()}</div>
            </div>
        </div>
    `).join('');
}

function handleDesktopSearch(event) {
    const query = event.target.value.toLowerCase().trim();
    const dropdown = document.getElementById('desktop-search-dropdown');
    const resultsContainer = document.getElementById('desktop-search-results-list');
    if (query.length === 0) {
        dropdown.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
        return;
    }
    dropdown.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
    const filtered = getSearchResults(query);
    if (filtered.length === 0) {
        resultsContainer.innerHTML = `<div class="text-center py-8 text-gray-400 font-bold uppercase tracking-widest text-xs">No products found</div>`;
        return;
    }
    resultsContainer.innerHTML = filtered.map(prod => `
        <div class="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors" onclick="window.location.href='product.html?id=${prod.id}'">
            <div class="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                <img src="${prod.img}" class="w-full h-full object-cover object-top">
            </div>
            <div class="flex-1 min-w-0">
                <h4 class="text-xs font-black text-gray-900 uppercase tracking-tight truncate">${prod.name}</h4>
                <span class="text-[10px] font-bold text-accent uppercase tracking-widest">${prod.category} > ${prod.subCategory}</span>
            </div>
            <div class="text-xs font-black text-gray-900 shrink-0">Rs. ${prod.price.toLocaleString()}</div>
        </div>
    `).join('');
}

document.addEventListener('click', (e) => {
    const container = document.getElementById('desktop-search-container');
    const input = document.getElementById('desktop-search-input');
    if (container && !container.contains(e.target) && !input.classList.contains('w-0')) {
        toggleDesktopSearch();
    }
});


// ==========================================
// 5. HOME PAGE LOGIC (UPDATED HEARTS ❤️)
// ==========================================
function renderCategories() {
    const container = document.getElementById('categories-container');
    if (!container) return;
    let html = '';
    categoriesData.forEach(cat => {
        html += `
        <a href="shop.html?category=${cat.query}" class="relative min-w-[220px] md:min-w-[280px] aspect-[4/5] rounded-3xl overflow-hidden group cursor-pointer shadow-lg snap-start block">
            <img src="${cat.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-accent/90 transition-colors duration-500"></div>
            <div class="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h4 class="text-white font-black uppercase tracking-tighter text-xl md:text-3xl mb-1">${cat.name}</h4>
                <span class="text-white/80 text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-white transition-colors">Explore <i class="fa-solid fa-arrow-right transform group-hover:translate-x-2 transition-transform"></i></span>
            </div>
        </a>`;
    });
    container.innerHTML = html;
}

function renderHomeProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;
    let html = '';
    productsData.slice(0,8).forEach(prod => {
        let starsHTML = '';
        for(let i=0; i<5; i++) { starsHTML += i < prod.rating ? `<i class="fa-solid fa-star text-yellow-400"></i>` : `<i class="fa-regular fa-star text-gray-300"></i>`; }
        
        // Wishlist Red Heart Logic
        const isWished = wishlist.some(w => w.id === prod.id);
        const heartClass = isWished ? 'fa-solid text-red-500' : 'fa-regular text-gray-400';

        html += `
        <div class="group relative flex flex-col bg-transparent cursor-pointer" onclick="window.location.href='product.html?id=${prod.id}'">
            <button onclick="toggleWishlistItem(event, ${prod.id})" class="absolute top-3 right-3 md:top-4 md:right-4 z-10 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-110">
                <i class="${heartClass} fa-heart transition-colors"></i>
            </button>
            <div class="w-full aspect-[3/4] rounded-2xl overflow-hidden relative bg-gray-200 mb-3 md:mb-5">
                <img src="${prod.img}" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700">
                <div class="absolute inset-x-0 bottom-0 p-3 md:p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
                    <button class="w-full bg-white/95 backdrop-blur-sm text-primary py-2.5 md:py-3.5 rounded-xl font-bold uppercase tracking-widest text-[10px] md:text-xs hover:bg-accent hover:text-white shadow-xl flex items-center justify-center gap-2" onclick="event.stopPropagation(); addToCart(${prod.id});">
                        <i class="fa-solid fa-bag-shopping"></i> Add to Bag
                    </button>
                </div>
            </div>
            <div class="flex flex-col flex-grow px-1">
                <span class="text-[9px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">${prod.category}</span>
                <h4 class="font-black text-gray-900 uppercase tracking-tight text-sm md:text-base mb-1 md:mb-2 line-clamp-1">${prod.name}</h4>
                <div class="flex gap-1 text-[8px] md:text-[10px] mb-2 md:mb-3">${starsHTML}</div>
                <div class="mt-auto flex items-center justify-between">
                    <span class="font-black text-accent text-base md:text-xl">Rs. ${prod.price.toLocaleString()}</span>
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

function renderOffers() {
    const container = document.getElementById('offers-container');
    if (!container) return;
    let html = '';
    offersData.forEach(offer => {
        html += `
        <div class="relative w-full h-[300px] md:h-[450px] rounded-3xl overflow-hidden group cursor-pointer" onclick="window.location.href='shop.html'">
            <img src="${offer.img}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000">
            <div class="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500"></div>
            <div class="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                <span class="text-accent font-black tracking-widest uppercase mb-2 md:mb-3 text-[10px] md:text-sm bg-white px-3 py-1 w-max rounded-full shadow-md">Limited Time</span>
                <h4 class="text-white font-black text-2xl md:text-5xl uppercase tracking-tighter mb-2 md:mb-4 leading-none">${offer.title}</h4>
                <p class="text-gray-200 font-medium mb-4 md:mb-8 text-xs md:text-lg max-w-sm line-clamp-2">${offer.subtitle}</p>
                <button class="w-max bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary px-6 md:px-8 py-2 md:py-3.5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-sm transition-all hover:scale-105">
                    ${offer.btnText}
                </button>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

function initHeroSlider() {
    const heroTrack = document.getElementById('hero-slider-track');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroPrev = document.getElementById('hero-prev');
    const heroNext = document.getElementById('hero-next');
    const heroDots = document.querySelectorAll('.hero-dot');
    if(heroTrack && heroSlides.length > 0) {
        let currentHeroSlide = 0;
        let heroAutoPlay;
        function updateDots(index) {
            heroDots.forEach((dot, i) => {
                if(i === index) {
                    dot.classList.replace('bg-white/40', 'bg-accent');
                    dot.classList.replace('hover:bg-white/80', 'bg-accent');
                    dot.classList.replace('w-3', 'w-10');
                } else {
                    dot.classList.replace('bg-accent', 'bg-white/40');
                    dot.classList.add('hover:bg-white/80');
                    dot.classList.replace('w-10', 'w-3');
                }
            });
        }
        function goToSlide(index) {
            currentHeroSlide = index;
            updateDots(index);
            heroTrack.scrollTo({ left: heroSlides[index].offsetLeft, behavior: 'smooth' });
        }
        function nextHeroSlide() { let nextIndex = (currentHeroSlide + 1) % heroSlides.length; goToSlide(nextIndex); }
        function prevHeroSlide() { let prevIndex = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length; goToSlide(prevIndex); }
        function startHeroAutoPlay() { clearInterval(heroAutoPlay); heroAutoPlay = setInterval(nextHeroSlide, 5000); }
        if(heroNext) heroNext.addEventListener('click', () => { nextHeroSlide(); startHeroAutoPlay(); });
        if(heroPrev) heroPrev.addEventListener('click', () => { prevHeroSlide(); startHeroAutoPlay(); });
        heroDots.forEach((dot, index) => { dot.addEventListener('click', () => { goToSlide(index); startHeroAutoPlay(); }); });
        heroTrack.addEventListener('scroll', () => {
            const scrollPos = heroTrack.scrollLeft;
            const slideWidth = heroSlides[0].clientWidth;
            const index = Math.round(scrollPos / slideWidth);
            if(index !== currentHeroSlide) { currentHeroSlide = index; updateDots(index); }
        });
        updateDots(0);
        startHeroAutoPlay();
    }
}

// ==========================================
// 6. SHOP PAGE LOGIC & FILTERS (UPDATED HEARTS ❤️)
// ==========================================

function toggleFilters() {
    const sidebar = document.getElementById('filter-sidebar');
    const overlay = document.getElementById('filter-overlay');
    if (sidebar && overlay) {
        if (sidebar.classList.contains('translate-x-full')) {
            sidebar.classList.remove('translate-x-full');
            overlay.classList.remove('hidden');
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
            
            const mobileContainer = document.getElementById('mobile-filter-container');
            const desktopFilters = document.getElementById('desktop-filters');
            if(mobileContainer && desktopFilters && mobileContainer.children.length === 0) {
                mobileContainer.innerHTML = desktopFilters.innerHTML;
                const headings = mobileContainer.querySelectorAll('h3');
                if(headings.length > 0) headings[0].style.display = 'none'; 
                attachFilterEvents(); 
            }
        } else {
            sidebar.classList.add('translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => {
                overlay.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }
}

function renderFilterOptions(baseData) {
    const subCategories = [...new Set(baseData.map(p => p.subCategory))];
    const subCatContainer = document.getElementById('filter-subcategories');
    if(subCatContainer && subCategories.length > 0) {
        subCatContainer.innerHTML = subCategories.map(sub => `
            <label class="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" class="sr-only filter-checkbox filter-input" value="${sub}" data-type="subcategory">
                <div class="w-4 h-4 rounded-md border border-gray-300 flex items-center justify-center group-hover:border-accent transition">
                    <i class="fa-solid fa-check text-[10px] text-white hidden"></i>
                </div>
                <span class="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition">${sub}</span>
            </label>`).join('');
    }
    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '8', '9', '10', 'One Size'];
    const sizeContainer = document.getElementById('filter-sizes');
    if (sizeContainer) {
        sizeContainer.innerHTML = sizes.map(size => `
            <label class="cursor-pointer">
                <input type="checkbox" class="sr-only filter-checkbox filter-input" value="${size}" data-type="size">
                <div class="w-full text-center border border-gray-200 rounded-lg py-2 text-xs font-bold text-gray-600 hover:border-accent hover:text-accent transition">${size}</div>
            </label>`).join('');
    }
    const prices = [
        { label: 'Under Rs 2000', min: 0, max: 2000 },
        { label: 'Rs 2000 - 5000', min: 2000, max: 5000 },
        { label: 'Over Rs 5000', min: 5000, max: 999999 }
    ];
    const priceContainer = document.getElementById('filter-prices');
    if (priceContainer) {
        priceContainer.innerHTML = prices.map((p) => `
            <label class="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="price" class="sr-only filter-radio filter-input" value="${p.min}-${p.max}" data-type="price">
                <div class="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-accent transition">
                    <div class="w-2 h-2 rounded-full bg-transparent"></div>
                </div>
                <span class="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition">${p.label}</span>
            </label>`).join('');
    }
    const colors = [{name:'Black', hex:'#000'}, {name:'White', hex:'#fff'}, {name:'Blue', hex:'#2563eb'}, {name:'Red', hex:'#dc2626'}, {name:'Green', hex:'#16a34a'}, {name:'Grey', hex:'#6b7280'}];
    const colorContainer = document.getElementById('filter-colors');
    if(colorContainer) {
        colorContainer.innerHTML = colors.map(c => `
            <label class="cursor-pointer group relative" title="${c.name}">
                <input type="checkbox" class="sr-only filter-checkbox filter-input" value="${c.name}" data-type="color">
                <div class="w-8 h-8 rounded-full shadow-sm border border-gray-200 flex items-center justify-center transition ring-2 ring-transparent group-hover:ring-accent/50" style="background-color: ${c.hex};">
                    <i class="fa-solid fa-check text-white text-[10px] hidden drop-shadow-md ${c.name === 'White' ? '!text-gray-900' : ''}"></i>
                </div>
            </label>`).join('');
    }
}

function renderShopProducts(dataToRender) {
    const container = document.getElementById('shop-products-container');
    const countText = document.getElementById('product-count-text');
    if (!container) return;

    if(countText) countText.innerText = `Showing ${dataToRender.length} products`;

    if(dataToRender.length === 0) {
        container.innerHTML = `<div class="w-full py-20 text-center text-gray-500 font-bold text-xl bg-white rounded-3xl border border-gray-100 shadow-sm">No products match your filters.</div>`;
        return;
    }

    let html = '';
    const mainCategories = ["Men", "Women", "Accessories"];

    mainCategories.forEach(mainCat => {
        const catProducts = dataToRender.filter(p => p.category === mainCat);
        if(catProducts.length > 0) {
            html += `
            <div class="w-full mb-16">
                <div class="flex items-center gap-6 mb-12">
                    <h2 class="text-5xl md:text-7xl font-black uppercase tracking-tighter text-gray-900 drop-shadow-sm">${mainCat}</h2>
                    <div class="flex-1 h-[4px] bg-gradient-to-r from-gray-300 to-transparent rounded-full"></div>
                </div>`;
            const subCategories = ["Shirts", "Pants", "Suits", "Dresses", "Skirts", "Tops", "Shoes", "Bags", "Hats"];
            subCategories.forEach(subCat => {
                const subProducts = catProducts.filter(p => p.subCategory === subCat);
                if(subProducts.length > 0) {
                    html += `
                    <div class="mb-12">
                        <h3 class="text-2xl md:text-3xl font-black uppercase tracking-widest text-accent mb-8 flex items-center gap-4 pl-2 border-l-4 border-accent">${subCat}</h3>
                        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">`;
                    subProducts.forEach(prod => {
                        let starsHTML = '';
                        for(let i=0; i<5; i++) { starsHTML += i < prod.rating ? `<i class="fa-solid fa-star text-yellow-400"></i>` : `<i class="fa-regular fa-star text-gray-300"></i>`; }
                        
                        // Wishlist Red Heart Logic
                        const isWished = wishlist.some(w => w.id === prod.id);
                        const heartClass = isWished ? 'fa-solid text-red-500' : 'fa-regular text-gray-400';

                        html += `
                        <div class="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_10px_40px_rgba(79,70,229,0.15)] transition-all duration-500 transform hover:-translate-y-2 cursor-pointer" onclick="window.location.href='product.html?id=${prod.id}'">
                            <button onclick="toggleWishlistItem(event, ${prod.id})" class="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:shadow-lg transition-all">
                                <i class="${heartClass} fa-heart transition-colors"></i>
                            </button>
                            <div class="w-full aspect-[3/4] relative bg-gray-100 overflow-hidden">
                                <img src="${prod.img}" class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700">
                                <div class="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
                                    <button class="w-full bg-accent/95 backdrop-blur-sm text-white py-3.5 rounded-xl font-bold uppercase tracking-widest text-[10px] md:text-xs hover:bg-gray-900 shadow-xl flex items-center justify-center gap-2" onclick="event.stopPropagation(); addToCart(${prod.id});">
                                        <i class="fa-solid fa-bag-shopping"></i> Add to Cart
                                    </button>
                                </div>
                            </div>
                            <div class="p-5 flex flex-col flex-grow">
                                <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">${prod.brand}</span>
                                <h4 class="font-black text-gray-900 uppercase tracking-tight text-sm md:text-base mb-1 line-clamp-1">${prod.name}</h4>
                                <div class="flex gap-1 text-[10px] mb-4">${starsHTML}</div>
                                <div class="mt-auto flex items-center justify-between">
                                    <span class="font-black text-accent text-xl">Rs. ${prod.price.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>`;
                    });
                    html += `</div> </div>`;
                }
            });
            html += `</div>`; 
        }
    });
    container.innerHTML = html;
}

function applyFilters() {
    let filteredData = [...currentBaseData];
    const checkedSubCats = Array.from(document.querySelectorAll('.filter-input[data-type="subcategory"]:checked')).map(cb => cb.value);
    const checkedSizes = Array.from(document.querySelectorAll('.filter-input[data-type="size"]:checked')).map(cb => cb.value);
    const checkedColors = Array.from(document.querySelectorAll('.filter-input[data-type="color"]:checked')).map(cb => cb.value);
    const selectedPrice = document.querySelector('.filter-input[data-type="price"]:checked');
    if (checkedSubCats.length > 0) filteredData = filteredData.filter(prod => checkedSubCats.includes(prod.subCategory));
    if (checkedSizes.length > 0) filteredData = filteredData.filter(prod => prod.sizes.some(size => checkedSizes.includes(size)));
    if (checkedColors.length > 0) filteredData = filteredData.filter(prod => checkedColors.includes(prod.color));
    if (selectedPrice) {
        const [min, max] = selectedPrice.value.split('-');
        filteredData = filteredData.filter(prod => prod.price >= parseInt(min) && prod.price <= parseInt(max));
    }
    const sortVal = document.getElementById('sort-select') ? document.getElementById('sort-select').value : 'latest';
    if(sortVal === 'price-low') filteredData.sort((a,b) => a.price - b.price);
    if(sortVal === 'price-high') filteredData.sort((a,b) => b.price - a.price);
    renderShopProducts(filteredData);
}

function clearFilters() {
    document.querySelectorAll('.filter-input').forEach(input => input.checked = false);
    document.getElementById('sort-select').value = 'latest';
    applyFilters();
}

function attachFilterEvents() {
    document.querySelectorAll('.filter-input').forEach(input => { input.addEventListener('change', applyFilters); });
    const sortSelect = document.getElementById('sort-select');
    if(sortSelect) sortSelect.addEventListener('change', applyFilters);
}

// ==========================================
// 7. PRODUCT DETAILS PAGE LOGIC (UPDATED HEARTS ❤️)
// ==========================================

window.selectProductSize = function(size) {
    currentSelectedSize = size;
    document.querySelectorAll('.size-btn').forEach(btn => {
        if(btn.dataset.size === size) {
            btn.classList.remove('border-gray-200', 'text-gray-900');
            btn.classList.add('border-accent', 'bg-accent', 'text-white');
        } else {
            btn.classList.remove('border-accent', 'bg-accent', 'text-white');
            btn.classList.add('border-gray-200', 'text-gray-900');
        }
    });
};

function initProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = productsData.find(p => p.id === productId);
    
    if(product) {
        document.getElementById('detail-img').src = product.img;
        document.getElementById('detail-brand').innerText = product.brand;
        document.getElementById('detail-title').innerText = product.name;
        document.getElementById('detail-price').innerText = "Rs. " + product.price.toLocaleString();
        
        let starsHTML = '';
        for(let i=0; i<5; i++) { starsHTML += i < product.rating ? `<i class="fa-solid fa-star text-yellow-400"></i>` : `<i class="fa-regular fa-star text-gray-300"></i>`; }
        document.getElementById('detail-rating').innerHTML = starsHTML;

        currentSelectedSize = product.sizes[0];

        document.getElementById('detail-sizes').innerHTML = product.sizes.map(s => {
            const isActive = s === currentSelectedSize;
            const activeClasses = isActive ? 'border-accent bg-accent text-white' : 'border-gray-200 text-gray-900';
            return `<button onclick="selectProductSize('${s}')" data-size="${s}" class="size-btn w-12 h-12 rounded-xl border-2 ${activeClasses} font-black hover:border-accent hover:text-accent transition-all focus:border-accent focus:bg-accent focus:text-white">${s}</button>`;
        }).join('');

        let colorHex = product.color === 'White' ? '#f8fafc' : product.color.toLowerCase();
        document.getElementById('detail-color').innerHTML = `
            <div class="w-8 h-8 rounded-full shadow-sm border border-gray-300" style="background-color: ${colorHex};"></div> 
            <span class="text-sm font-bold text-gray-600 uppercase tracking-widest">${product.color}</span>
        `;
        
        document.getElementById('dynamic-breadcrumbs').innerHTML = `
            <a href="index.html" class="hover:text-gray-900 transition-colors">Home</a>
            <i class="fa-solid fa-angle-right opacity-50"></i>
            <a href="shop.html?category=${product.category}" class="hover:text-gray-900 transition-colors">${product.category}</a>
            <i class="fa-solid fa-angle-right opacity-50"></i>
            <span class="text-accent">${product.name}</span>
        `;

        document.getElementById('add-to-cart-btn').onclick = () => {
            addToCart(product.id, currentSelectedSize);
        };

        // Injecting Red Heart on Detail Page
        const imgContainer = document.getElementById('detail-img').parentElement;
        const existingBtn = imgContainer.querySelector('button');
        if(existingBtn) existingBtn.remove(); // Purana button hata do
        
        const isWished = wishlist.some(w => w.id === product.id);
        const heartClass = isWished ? 'fa-solid text-red-500' : 'fa-regular text-gray-400';
        
        imgContainer.insertAdjacentHTML('beforeend', `
            <button onclick="toggleWishlistItem(event, ${product.id})" class="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-110">
                <i class="${heartClass} fa-heart text-lg md:text-xl transition-colors"></i>
            </button>
        `);

    } else {
        document.getElementById('product-details-container').innerHTML = `
            <div class="text-center py-32 flex flex-col items-center">
                <i class="fa-solid fa-triangle-exclamation text-6xl text-red-400 mb-4"></i>
                <h2 class="text-3xl font-black uppercase tracking-tighter text-gray-900">Product Not Found</h2>
                <button onclick="window.location.href='shop.html'" class="mt-6 bg-primary text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all">Back to Shop</button>
            </div>
        `;
    }
}

// ==========================================
// 8. CHECKOUT PAGE LOGIC (WITH CUSTOM POPUPS)
// ==========================================

function showPopupMessage(message, type = 'error') {
    const popupId = 'popup-' + Date.now();
    const bgColor = type === 'success' ? 'bg-emerald-500' : 'bg-red-500';
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation';

    const popupHTML = `
        <div id="${popupId}" class="fixed top-6 right-6 z-[300] flex items-center gap-3 px-6 py-4 rounded-2xl text-white shadow-[0_10px_40px_rgba(0,0,0,0.2)] transform translate-x-[150%] transition-transform duration-500 ${bgColor}">
            <i class="fa-solid ${icon} text-xl"></i>
            <p class="font-bold tracking-widest text-xs md:text-sm uppercase">${message}</p>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', popupHTML);
    const popupEl = document.getElementById(popupId);

    setTimeout(() => popupEl.classList.remove('translate-x-[150%]'), 10);

    setTimeout(() => {
        popupEl.classList.add('translate-x-[150%]');
        setTimeout(() => popupEl.remove(), 500);
    }, 3000);
}

function initCheckoutPage() {
    const container = document.getElementById('checkout-items-container');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const totalEl = document.getElementById('checkout-total');

    if (cart.length === 0) {
        container.innerHTML = `<p class="text-sm font-bold text-gray-400 text-center py-4">Your bag is empty.</p>`;
        subtotalEl.innerText = "Rs. 0";
        shippingEl.innerText = "Rs. 0";
        totalEl.innerText = "Rs. 0";
        return;
    }

    let subtotal = 0;
    container.innerHTML = cart.map(item => {
        subtotal += (item.price * item.quantity);
        return `
        <div class="flex items-center gap-4">
            <div class="w-16 h-20 rounded-xl bg-gray-100 overflow-hidden shrink-0 relative">
                <img src="${item.img}" class="w-full h-full object-cover object-top">
                <span class="absolute -top-2 -right-2 bg-gray-900 text-white text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">${item.quantity}</span>
            </div>
            <div class="flex flex-col justify-center flex-1">
                <h4 class="text-xs font-black text-gray-900 uppercase tracking-tight line-clamp-1">${item.name}</h4>
                <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">${item.color} | Size: ${item.selectedSize}</span>
            </div>
            <div class="text-sm font-black text-gray-900 shrink-0">
                Rs. ${(item.price * item.quantity).toLocaleString()}
            </div>
        </div>
        `;
    }).join('');

    let shipping = subtotal >= 5000 ? 0 : 250;
    let total = subtotal + shipping;

    subtotalEl.innerText = "Rs. " + subtotal.toLocaleString();
    shippingEl.innerText = shipping === 0 ? "FREE" : "Rs. " + shipping;
    totalEl.innerText = "Rs. " + total.toLocaleString();
}

function placeOrder() {
    if(cart.length === 0) {
        showPopupMessage("Your cart is empty! Please add items.", "error");
        return;
    }

    const email = document.getElementById('chk-email').value.trim();
    const phone = document.getElementById('chk-phone').value.trim();
    const fname = document.getElementById('chk-fname').value.trim();
    const address = document.getElementById('chk-address').value.trim();
    const zip = document.getElementById('chk-zip').value.trim();

    if(!email || !phone || !fname || !address || !zip) {
        showPopupMessage("Please fill all required details!", "error");
        return;
    }

    showPopupMessage("Order Placed Successfully! 🎉", "success");
    
    cart = []; 
    saveCartToStorage(); 
    
    setTimeout(() => {
        window.location.href = "index.html"; 
    }, 2500);
}


// ==========================================
// 9. MASTER ROUTER (PAGE INITIALIZATION)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    
    // Counters update on load
    updateCartBadges();
    updateWishlistCount(); // NEW

    // Inject Cart, Wishlist & Search Globally
    injectCartDrawer();
    injectWishlistDrawer(); // NEW
    injectMobileSearchOverlay();
    
    document.getElementById('mobile-search-input').addEventListener('input', handleMobileSearch);
    const deskInput = document.getElementById('desktop-search-input');
    if(deskInput) deskInput.addEventListener('input', handleDesktopSearch);

    // Check if we are on Home Page
    if(document.getElementById('categories-container')){
        renderCategories();
        renderHomeProducts();
        renderOffers();
        initHeroSlider();
    }

    // Check if we are on Shop Page
    if(document.getElementById('shop-products-container')) {
        const urlParams = new URLSearchParams(window.location.search);
        const genderParam = urlParams.get('category') || urlParams.get('gender');
        const typeParam = urlParams.get('type');
        
        if(genderParam) {
            document.getElementById('page-title').innerText = genderParam + " Collection";
            currentBaseData = productsData.filter(p => p.category.toLowerCase() === genderParam.toLowerCase());
            const breadcrumbMiddle = document.getElementById('breadcrumb-middle');
            if(breadcrumbMiddle) {
                breadcrumbMiddle.innerHTML = `<a href="shop.html?category=${genderParam}" class="hover:text-white transition-colors">${genderParam}</a> <i class="fa-solid fa-angle-right opacity-50 mx-1"></i>`;
            }
            document.getElementById('breadcrumb-current').innerText = typeParam ? typeParam : "All Items";
        } else {
            currentBaseData = [...productsData];
        }

        renderFilterOptions(currentBaseData);

        if(typeParam) {
            const typeCheckbox = document.querySelector(`.filter-input[data-type="subcategory"][value="${typeParam}"]`);
            if(typeCheckbox) typeCheckbox.checked = true;
        }
        attachFilterEvents();
        applyFilters(); 
    }

    // Check if we are on Product Details Page
    if(document.getElementById('product-details-container')){
        initProductDetails();
    }

    // Check if we are on Checkout Page
    if(document.getElementById('checkout-items-container')) {
        initCheckoutPage();
    }
});

// ==========================================
// 11. AUTHENTICATION (LOGIN / SIGNUP) LOGIC
// ==========================================

// Toggle Between Login and Signup Forms
window.toggleAuthMode = function(mode) {
    const loginContainer = document.getElementById('login-container');
    const signupContainer = document.getElementById('signup-container');
    
    if (!loginContainer || !signupContainer) return;

    if (mode === 'signup') {
        // Hide Login
        loginContainer.classList.remove('translate-x-0', 'opacity-100', 'z-10');
        loginContainer.classList.add('-translate-x-12', 'opacity-0', 'pointer-events-none', 'z-0');
        // Show Signup
        signupContainer.classList.remove('translate-x-12', 'opacity-0', 'pointer-events-none', 'z-0');
        signupContainer.classList.add('translate-x-0', 'opacity-100', 'z-10');
    } else {
        // Hide Signup
        signupContainer.classList.remove('translate-x-0', 'opacity-100', 'z-10');
        signupContainer.classList.add('translate-x-12', 'opacity-0', 'pointer-events-none', 'z-0');
        // Show Login
        loginContainer.classList.remove('-translate-x-12', 'opacity-0', 'pointer-events-none', 'z-0');
        loginContainer.classList.add('translate-x-0', 'opacity-100', 'z-10');
    }
};

// Toggle Password Visibility (Eye Icon)
window.togglePasswordVisibility = function(inputId, iconElement) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        iconElement.classList.remove('fa-eye');
        iconElement.classList.add('fa-eye-slash');
        iconElement.classList.add('text-accent');
    } else {
        input.type = "password";
        iconElement.classList.remove('fa-eye-slash');
        iconElement.classList.add('fa-eye');
        iconElement.classList.remove('text-accent');
    }
};

// Handle Login Submission
window.handleLogin = function(event) {
    event.preventDefault(); // Page refresh hone se rokna
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (email && password) {
        showPopupMessage("Welcome back, Ali! 🎉", "success");
        
        // As a premium feel, thori der baad home page par redirect karna
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
};

// Handle Signup Submission
window.handleSignup = function(event) {
    event.preventDefault(); // Page refresh hone se rokna
    
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    if (name && email && password) {
        showPopupMessage("Account Created Successfully! Welcome to StyleLoom 🌟", "success");
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2500);
    }
};