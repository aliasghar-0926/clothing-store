// ==========================================
// 1. CATEGORIES & OFFERS DATA (For Home Page)
// ==========================================

const categoriesData = [
    { id: 1, name: "Men's Casual", query: "Men", img: "Images/Img17.webp" },
    { id: 2, name: "Women's Wear", query: "Women", img: "Images/Img33.webp" },
    { id: 4, name: "Accessories", query: "Accessories", img: "Images/Img73.webp" }
];

const offersData = [
    { id: 1, title: "Winter Clearance", subtitle: "Up to 70% off on all outerwear", btnText: "Shop Collection", img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=1200&auto=format&fit=crop" },
    { id: 2, title: "Spring Essentials", subtitle: "Fresh colors for the new season", btnText: "Explore Now", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop" }
];

// ==========================================
// 2. MASTER PRODUCTS DATA (For Home, Shop & Product Details)
// ==========================================

const productsData = [
    // ================= MEN : SHIRTS (8 Items) =================   
    { id: 101, name: "Premium White T-Shirt", category: "Men", subCategory: "Shirts", price: 1999, rating: 5, brand: "Nike", color: "White", sizes: ["S", "M", "L"], img: "Images/Img1.webp" },
    { id: 102, name: "Black Casual Shirt", category: "Men", subCategory: "Shirts", price: 2499, rating: 4, brand: "Zara", color: "Black", sizes: ["M", "L", "XL"], img: "Images/Img2.webp" },
    { id: 116, name: "Urban Graphic Oversized Tee", category: "Men", subCategory: "Shirts", price: 2199, rating: 5, brand: "Zara", color: "Dark Gray", sizes: ["M", "L", "XL"], img: "Images/Img3.webp" },
    { id: 117, name: "Classic Navy Blue Crewneck", category: "Men", subCategory: "Shirts", price: 1499, rating: 4, brand: "Levis", color: "Blue", sizes: ["S", "M", "L", "XL"], img: "Images/Img4.webp" },
    { id: 118, name: "Essential Cotton Polo Shirt", category: "Men", subCategory: "Shirts", price: 2999, rating: 4, brand: "Puma", color: "Navy", sizes: ["M", "L"], img: "Images/Img5.webp" },
    { id: 120, name: "Red Plaid Flannel Shirt", category: "Men", subCategory: "Shirts", price: 3299, rating: 5, brand: "Levis", color: "Red", sizes: ["M", "L", "XL"], img: "Images/Img6.webp" },
    { id: 121, name: "Light Wash Denim Shirt", category: "Men", subCategory: "Shirts", price: 3899, rating: 4, brand: "Zara", color: "Light Blue", sizes: ["S", "M", "L"], img: "Images/Img7.webp" },
    { id: 122, name: "Tropical Print Summer Shirt", category: "Men", subCategory: "Shirts", price: 2599, rating: 5, brand: "Puma", color: "Green", sizes: ["M", "L", "XL", "XXL"], img: "Images/Img8.webp" },

    // ================= MEN : PANTS (8 Items) =================
    
    { "id": 106, "name": "Beige Casual Chinos", "category": "Men", "subCategory": "Pants", "price": 2499, "rating": 4, "brand": "Levis", "color": "Beige", "sizes": ["30", "32", "34"], "img": "Images/Img9.webp" },
    { "id": 114, "name": "Vintage Cargo Pants", "category": "Men", "subCategory": "Pants", "price": 2799, "rating": 4, "brand": "Adidas", "color": "Olive Green", "sizes": ["32", "34"], "img": "Images/Img10.webp" },
    { "id": 123, "name": "Black Slim Fit Jeans", "category": "Men", "subCategory": "Pants", "price": 3499, "rating": 4, "brand": "Levis", "color": "Black", "sizes": ["30", "32", "34", "36"], "img": "Images/Img11.webp" },
    { "id": 124, "name": "Grey Comfort Joggers", "category": "Men", "subCategory": "Pants", "price": 2299, "rating": 5, "brand": "Nike", "color": "Grey", "sizes": ["S", "M", "L"], "img": "Images/Img12.webp" },
    { "id": 125, "name": "Navy Blue Tailored Trousers", "category": "Men", "subCategory": "Pants", "price": 2899, "rating": 4, "brand": "Zara", "color": "Navy Blue", "sizes": ["32", "34", "36"], "img": "Images/Img13.webp" },
    { "id": 129, "name": "Khaki Slim Trousers", "category": "Men", "subCategory": "Pants", "price": 2699, "rating": 5, "brand": "Puma", "color": "Khaki", "sizes": ["30", "32", "34"], "img": "Images/Img14.webp" },
    { "id": 130, "name": "Blue Classic Denim Jeans", "category": "Men", "subCategory": "Pants", "price": 3199, "rating": 4, "brand": "Levis", "color": "Blue", "sizes": ["30", "32", "34", "36"], "img": "Images/Img15.webp" },
    { "id": 131, "name": "Olive Green Cargo Pants", "category": "Men", "subCategory": "Pants", "price": 2999, "rating": 5, "brand": "Adidas", "color": "Olive Green", "sizes": ["32", "34", "36"], "img": "Images/Img16.webp" },


    // ================= MEN : SUITS (8 Items) =================
    { "id": 105, "name": "Charcoal Formal Suit", "category": "Men", "subCategory": "Suits", "price": 12999, "rating": 5, "brand": "Zara", "color": "Charcoal", "sizes": ["M", "L", "XL"], "img": "Images/Img17.webp" },
    { "id": 132, "name": "Navy Blue Two-Piece Suit", "category": "Men", "subCategory": "Suits", "price": 14500, "rating": 5, "brand": "Levis", "color": "Navy Blue", "sizes": ["S", "M", "L"], "img": "Images/Img18.webp" },
    { "id": 133, "name": "Grey Checkered Suit", "category": "Men", "subCategory": "Suits", "price": 13999, "rating": 4, "brand": "Zara", "color": "Grey Checkered", "sizes": ["M", "L", "XL"], "img": "Images/Img19.webp" },
    { "id": 134, "name": "Black Wedding Tuxedo", "category": "Men", "subCategory": "Suits", "price": 18999, "rating": 5, "brand": "Zara", "color": "Black", "sizes": ["M", "L"], "img": "Images/Img20.webp" },
    { "id": 135, "name": "Beige Summer Suit", "category": "Men", "subCategory": "Suits", "price": 11999, "rating": 4, "brand": "Levis", "color": "Beige", "sizes": ["S", "M", "L"], "img": "Images/Img21.webp" },
    { "id": 136, "name": "Brown Slim Fit Suit", "category": "Men", "subCategory": "Suits", "price": 15499, "rating": 5, "brand": "Zara", "color": "Brown", "sizes": ["M", "L", "XL"], "img": "Images/Img22.webp" },
    { "id": 137, "name": "Maroon Prom Suit", "category": "Men", "subCategory": "Suits", "price": 16999, "rating": 4, "brand": "Levis", "color": "Maroon", "sizes": ["M", "L"], "img": "Images/Img23.webp" },
    { "id": 138, "name": "Light Blue Linen Suit", "category": "Men", "subCategory": "Suits", "price": 12599, "rating": 5, "brand": "Zara", "color": "Light Blue", "sizes": ["S", "M", "L"], "img": "Images/Img24.webp" },

    // ================= MEN : SHOES (8 Items) =================
    { id: 104, name: "High-Top Sneakers", category: "Men", subCategory: "Shoes", price: 5999, rating: 5, brand: "Puma", color: "Black", sizes: ["8", "9", "10"], img: "Images/Img25.webp" },
    { id: 139, name: "White Classic Sneakers", category: "Men", subCategory: "Shoes", price: 4999, rating: 4, brand: "Nike", color: "White", sizes: ["8", "9", "10", "11"], img: "Images/Img26.webp" },
    { id: 140, name: "Black Leather Loafers", category: "Men", subCategory: "Shoes", price: 7499, rating: 5, brand: "Zara", color: "Black", sizes: ["7", "8", "9"], img: "Images/Img27.webp" },
    { id: 141, name: "Brown Oxford Shoes", category: "Men", subCategory: "Shoes", price: 8999, rating: 5, brand: "Levis", color: "Black", sizes: ["8", "9", "10"], img: "Images/Img28.webp" },
    { id: 142, name: "Sports Running Shoes", category: "Men", subCategory: "Shoes", price: 6599, rating: 4, brand: "Adidas", color: "Blue", sizes: ["9", "10", "11"], img: "Images/Img29.webp" },
    { id: 143, name: "Suede Chelsea Boots", category: "Men", subCategory: "Shoes", price: 9299, rating: 5, brand: "Zara", color: "Black", sizes: ["8", "9"], img: "Images/Img30.webp" },
    { id: 144, name: "Grey Slip-On Sneakers", category: "Men", subCategory: "Shoes", price: 3499, rating: 4, brand: "Puma", color: "Grey", sizes: ["8", "9", "10"], img: "Images/Img31.webp" },
    { id: 145, name: "Navy Boat Shoes", category: "Men", subCategory: "Shoes", price: 5499, rating: 4, brand: "Levis", color: "Blue", sizes: ["7", "8", "9", "10"], img: "Images/Img32.webp" },

    // ================= WOMEN : DRESSES (8 Items) =================
    { id: 103, name: "Summer Floral Dress", category: "Women", subCategory: "Dresses", price: 3499, rating: 5, brand: "Zara", color: "Red", sizes: ["XS", "S", "M"], img: "Images/Img33.webp" },
    { id: 146, name: "Black Evening Gown", category: "Women", subCategory: "Dresses", price: 8999, rating: 5, brand: "Zara", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img34.webp" },
    { id: 147, name: "White Summer Maxi", category: "Women", subCategory: "Dresses", price: 4299, rating: 4, brand: "Levis", color: "White", sizes: ["XS", "S", "M"], img: "Images/Img35.webp" },
    { id: 148, name: "Red Cocktail Dress", category: "Women", subCategory: "Dresses", price: 5999, rating: 5, brand: "Zara", color: "Red", sizes: ["S", "M"], img: "Images/Img36.webp" },
    { id: 149, name: "Emerald Wrap Dress", category: "Women", subCategory: "Dresses", price: 4599, rating: 4, brand: "Puma", color: "Green", sizes: ["M", "L", "XL"], img: "Images/Img37.webp" },
    { id: 150, name: "Yellow Floral Sundress", category: "Women", subCategory: "Dresses", price: 3199, rating: 5, brand: "Levis", color: "White", sizes: ["XS", "S", "M"], img: "Images/Img38.webp" },
    { id: 151, name: "Silk Slip Dress", category: "Women", subCategory: "Dresses", price: 6499, rating: 5, brand: "Zara", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img39.webp" },
    { id: 152, name: "Blue Denim Dress", category: "Women", subCategory: "Dresses", price: 4999, rating: 4, brand: "Levis", color: "Blue", sizes: ["S", "M", "L"], img: "Images/Img40.webp" },

    // ================= WOMEN : SKIRTS (8 Items) =================
    { id: 110, name: "Pleated Midi Skirt", category: "Women", subCategory: "Skirts", price: 3199, rating: 4, brand: "Zara", color: "White", sizes: ["S", "M"], img: "Images/Img41.webp" },
    { id: 159, name: "Black Mini Skirt", category: "Women", subCategory: "Skirts", price: 2499, rating: 5, brand: "Levis", color: "Black", sizes: ["XS", "S", "M"], img: "Images/Img42.webp" },
    { id: 160, name: "Classic Denim Skirt", category: "Women", subCategory: "Skirts", price: 2999, rating: 4, brand: "Zara", color: "Blue", sizes: ["S", "M", "L"], img: "Images/Img43.webp" },
    { id: 161, name: "Plaid Tennis Skirt", category: "Women", subCategory: "Skirts", price: 2199, rating: 5, brand: "Puma", color: "Red", sizes: ["XS", "S", "M"], img: "Images/Img44.webp" },
    { id: 162, name: "Faux Leather Skirt", category: "Women", subCategory: "Skirts", price: 3599, rating: 5, brand: "Zara", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img45.webp" },
    { id: 163, name: "Floral Midi Skirt", category: "Women", subCategory: "Skirts", price: 3299, rating: 4, brand: "Levis", color: "White", sizes: ["S", "M", "L"], img: "Images/Img46.webp" },
    { id: 164, name: "Pink Ruffle Skirt", category: "Women", subCategory: "Skirts", price: 2899, rating: 4, brand: "Zara", color: "Red", sizes: ["XS", "S"], img: "Images/Img47.webp" },
    { id: 165, name: "Grey Pencil Skirt", category: "Women", subCategory: "Skirts", price: 2799, rating: 5, brand: "Puma", color: "Grey", sizes: ["S", "M", "L"], img: "Images/Img48.webp" },

    // ================= WOMEN : TOPS (8 Items) =================
    { id: 113, name: "Ribbed Turtleneck", category: "Women", subCategory: "Tops", price: 2199, rating: 4, brand: "Levis", color: "Black", sizes: ["S", "M"], img: "Images/Img49.webp" },
    { id: 119, name: "Ribbed Crop T-Shirt", category: "Women", subCategory: "Tops", price: 1799, rating: 5, brand: "Nike", color: "White", sizes: ["XS", "S", "M"], img: "Images/Img50.webp" },
    { id: 153, name: "Black Basic Tank Top", category: "Women", subCategory: "Tops", price: 1299, rating: 5, brand: "Zara", color: "Black", sizes: ["XS", "S", "M", "L"], img: "Images/Img51.webp" },
    { id: 154, name: "Silk Button-Up Blouse", category: "Women", subCategory: "Tops", price: 3499, rating: 4, brand: "Levis", color: "White", sizes: ["S", "M", "L"], img: "Images/Img52.webp" },
    { id: 155, name: "Off-Shoulder White Top", category: "Women", subCategory: "Tops", price: 2599, rating: 5, brand: "Zara", color: "White", sizes: ["XS", "S", "M"], img: "Images/Img53.webp" },
    { id: 156, name: "Graphic Oversized Tee", category: "Women", subCategory: "Tops", price: 1999, rating: 4, brand: "Nike", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img54.webp" },
    { id: 157, name: "Red Halter Neck Top", category: "Women", subCategory: "Tops", price: 2199, rating: 5, brand: "Zara", color: "Red", sizes: ["XS", "S", "M"], img: "Images/Img55.webp" },
    { id: 158, name: "Lace Trim Cami", category: "Women", subCategory: "Tops", price: 1599, rating: 4, brand: "Puma", color: "White", sizes: ["S", "M"], img: "Images/Img56.webp" },

    // ================= WOMEN : PANTS (8 Items) =================
    { id: 126, name: "High-Waist Wide Leg Pants", category: "Women", subCategory: "Pants", price: 3199, rating: 5, brand: "Zara", color: "White", sizes: ["XS", "S", "M"], img: "Images/Img57.webp" },
    { id: 127, name: "Classic Blue Mom Jeans", category: "Women", subCategory: "Pants", price: 3999, rating: 5, brand: "Levis", color: "Blue", sizes: ["26", "28", "30"], img: "Images/Img58.webp" },
    { id: 128, name: "Seamless Yoga Leggings", category: "Women", subCategory: "Pants", price: 2499, rating: 4, brand: "Puma", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img59.webp" },
    { id: 166, name: "Black Flared Trousers", category: "Women", subCategory: "Pants", price: 3499, rating: 5, brand: "Zara", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img60.webp" },
    { id: 167, name: "White Linen Pants", category: "Women", subCategory: "Pants", price: 2999, rating: 4, brand: "Levis", color: "White", sizes: ["S", "M", "L", "XL"], img: "Images/Img61.webp" },
    { id: 168, name: "Grey Casual Joggers", category: "Women", subCategory: "Pants", price: 2299, rating: 5, brand: "Nike", color: "Grey", sizes: ["XS", "S", "M"], img: "Images/Img62.webp" },
    { id: 169, name: "Faux Leather Leggings", category: "Women", subCategory: "Pants", price: 2799, rating: 5, brand: "Zara", color: "Black", sizes: ["S", "M", "L"], img: "Images/Img63.webp" },
    { id: 170, name: "Olive Green Cargo Pants", category: "Women", subCategory: "Pants", price: 3299, rating: 4, brand: "Adidas", color: "Green", sizes: ["S", "M", "L"], img: "Images/Img64.webp" },

    // ================= WOMEN : SHOES (8 Items) =================
    { id: 115, name: "Chunky Chelsea Boots", category: "Women", subCategory: "Shoes", price: 6499, rating: 5, brand: "Nike", color: "Black", sizes: ["8", "9"], img: "Images/Img65.webp" },
    { id: 171, name: "White Platform Sneakers", category: "Women", subCategory: "Shoes", price: 5499, rating: 5, brand: "Puma", color: "White", sizes: ["6", "7", "8"], img: "Images/Img66.webp" },
    { id: 172, name: "Black Stiletto Heels", category: "Women", subCategory: "Shoes", price: 4999, rating: 4, brand: "Zara", color: "Black", sizes: ["6", "7", "8", "9"], img: "Images/Img67.webp" },
    { id: 173, name: "Beige Ankle Boots", category: "Women", subCategory: "Shoes", price: 5999, rating: 5, brand: "Levis", color: "White", sizes: ["7", "8", "9"], img: "Images/Img68.webp" },
    { id: 174, name: "Strappy Summer Sandals", category: "Women", subCategory: "Shoes", price: 3499, rating: 4, brand: "Zara", color: "Black", sizes: ["6", "7", "8"], img: "Images/Img69.webp" },
    { id: 175, name: "Red Classic Pumps", category: "Women", subCategory: "Shoes", price: 4599, rating: 5, brand: "Zara", color: "Red", sizes: ["7", "8", "9"], img: "Images/Img70.webp" },
    { id: 176, name: "Gym Running Trainers", category: "Women", subCategory: "Shoes", price: 6299, rating: 5, brand: "Nike", color: "Blue", sizes: ["6", "7", "8", "9"], img: "Images/Img71.webp" },
    { id: 177, name: "Leather Loafers", category: "Women", subCategory: "Shoes", price: 5299, rating: 4, brand: "Levis", color: "Black", sizes: ["7", "8", "9"], img: "Images/Img72.webp" },

    // ================= ACCESSORIES : BAGS (8 Items) =================
    { id: 107, name: "Leather Crossbody Bag", category: "Accessories", subCategory: "Bags", price: 3299, rating: 4, brand: "Puma", color: "Red", sizes: ["One Size"], img: "Images/Img73.webp" },
    { id: 178, name: "Black Canvas Tote", category: "Accessories", subCategory: "Bags", price: 1999, rating: 5, brand: "Levis", color: "Black", sizes: ["One Size"], img: "Images/Img74.webp" },
    { id: 179, name: "Brown Leather Backpack", category: "Accessories", subCategory: "Bags", price: 5499, rating: 5, brand: "Zara", color: "Black", sizes: ["One Size"], img: "Images/Img75.webp" },
    { id: 180, name: "Nylon Messenger Bag", category: "Accessories", subCategory: "Bags", price: 2899, rating: 4, brand: "Nike", color: "Black", sizes: ["One Size"], img: "Images/Img76.webp" },
    { id: 181, name: "Mini Quilted Crossbody", category: "Accessories", subCategory: "Bags", price: 3999, rating: 5, brand: "Zara", color: "White", sizes: ["One Size"], img: "Images/Img77.webp" },
    { id: 182, name: "Elegant Evening Clutch", category: "Accessories", subCategory: "Bags", price: 4299, rating: 4, brand: "Levis", color: "Black", sizes: ["One Size"], img: "Images/Img78.webp" },
    { id: 183, name: "Sports Duffle Bag", category: "Accessories", subCategory: "Bags", price: 4999, rating: 5, brand: "Adidas", color: "Blue", sizes: ["One Size"], img: "Images/Img79.webp" },
    { id: 184, name: "Woven Summer Tote", category: "Accessories", subCategory: "Bags", price: 2499, rating: 4, brand: "Zara", color: "White", sizes: ["One Size"], img: "Images/Img80.webp" },

    // ================= ACCESSORIES : HATS (8 Items) =================
    { id: 108, name: "Winter Beanie Knit", category: "Accessories", subCategory: "Hats", price: 999, rating: 5, brand: "Adidas", color: "Black", sizes: ["One Size"], img: "Images/Img81.webp" },
    { id: 185, name: "White Cotton Bucket Hat", category: "Accessories", subCategory: "Hats", price: 1299, rating: 4, brand: "Nike", color: "White", sizes: ["One Size"], img: "Images/Img82.webp" },
    { id: 186, name: "Wide Brim Straw Hat", category: "Accessories", subCategory: "Hats", price: 1899, rating: 5, brand: "Zara", color: "White", sizes: ["One Size"], img: "Images/Img83.webp" },
    { id: 187, name: "NY Classic Baseball Cap", category: "Accessories", subCategory: "Hats", price: 1499, rating: 5, brand: "Puma", color: "Blue", sizes: ["One Size"], img: "Images/Img84.webp" },
    { id: 188, name: "Wool Fedora Hat", category: "Accessories", subCategory: "Hats", price: 2999, rating: 4, brand: "Levis", color: "Black", sizes: ["One Size"], img: "Images/Img85.webp" },
    { id: 189, name: "Grey French Beret", category: "Accessories", subCategory: "Hats", price: 1599, rating: 5, brand: "Zara", color: "Grey", sizes: ["One Size"], img: "Images/Img86.webp" },
    { id: 190, name: "Summer Sports Visor", category: "Accessories", subCategory: "Hats", price: 1199, rating: 4, brand: "Nike", color: "White", sizes: ["One Size"], img: "Images/Img87.webp" },
    { id: 191, name: "Black Snapback Cap", category: "Accessories", subCategory: "Hats", price: 1399, rating: 5, brand: "Adidas", color: "Black", sizes: ["One Size"], img: "Images/Img88.webp" }
];