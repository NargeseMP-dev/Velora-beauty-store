


const CATEGORIES = {
    makeup: {
        label: 'Makeup', 
        text: 'Lips, eyes and face for every look',
        how: 'Apply to clean, moisturized skin. Start with a small amount and build up to your desired intensity. Blend well for a seamless finish.',
        ingredients: 'Aqua, Glycerin, Dimethicone, Vitamin E, Natural Pigments. The full ingredient list is shown on the packaging.'
    },
    skincare: {
        label: 'Skin Care', 
        text: 'Gentle formulas for glowing skin',
        how: 'Apply to clean skin morning and night. Gently massage until fully absorbed. Use sunscreen during the day.',
        ingredients: 'Aqua, Glycerin, Hyaluronic Acid, Vitamin C, Panthenol. The full ingredient list is shown on the packaging.'
    },
    haircare: {
        label: 'Hair Care', 
        text: 'Shine, strength and softness',
        how: 'Apply to wet or dry hair, focus on the lengths and ends, then rinse as directed on the packaging.',
        ingredients: 'Aqua, Keratin, Argan Oil, Panthenol, Glycerin. The full ingredient list is shown on the packaging.'
    },
    bodycare: {
        label: 'Body Care', 
        text: 'Soft, nourished skin from head to toe',
        how: 'Apply to clean skin and massage gently until fully absorbed. Use daily for best results.',
        ingredients: 'Aqua, Shea Butter, Glycerin, Vitamin E, Natural Extracts. The full ingredient list is shown on the packaging.'
    },
    fragrance: {
        label: 'Fragrance', 
        text: 'Signature scents you will love',
        how: 'Spray on pulse points such as wrists and neck from a distance of about 15 cm.',
        ingredients: 'Alcohol Denat., Parfum, Aqua, Linalool, Limonene. The full ingredient list is shown on the packaging.'
    },
    accessories: {
        label: 'Accessories', 
        text: 'Brushes, sponges and beauty tools',
        how: 'Wash gently with mild soap and warm water after use and let it air dry.',
        ingredients: 'Synthetic fibers, aluminum ferrule, wooden handle.'
    }
};

//Products

const PRODUCTS = [
    { 
        id: 'matte-lipstick', name: 'Matte Liquid Lipstick', 
        cat: 'makeup', price: 18.00, 
        old: 24.00, rating: 4.8, 
        reviews: 124, 
        tags: ['best', 'featured'], 
        short: 'Long-lasting velvet color', 
        desc: 'A weightless liquid formula that glides on smooth and dries to a soft matte finish. Rich pigment delivers full color in one stroke without drying your lips.', 
        details: ['Finish: Matte', 'Size: 5 ml', 'Wear time: up to 12 hours', 'Cruelty-free'], 
        colors: [{ name: 'Rose', hex: '#C2185B' }, { name: 'Nude', hex: '#C9967C' }, { name: 'Berry', hex: '#7A1F4D' }] 
    },

    { 
        id: 'lip-gloss', 
        name: 'Hydrating Lip Gloss', 
        cat: 'makeup', price: 12.00, old: 14.00, 
        rating: 4.6, reviews: 89, 
        tags: ['new'], 
        short: 'Glossy shine, soft feel', 
        desc: 'Infused with nourishing oils for plump, hydrated lips. Wear it alone for a natural shine or over lipstick for extra dimension.', details: ['Finish: Glossy', 'Size: 8 ml', 'Non-sticky formula', 'Vegan'], 
        colors: [{ name: 'Clear', hex: '#F5D9D9' }, { name: 'Pink', hex: '#F28AB2' }, { name: 'Coral', hex: '#F4806B' }] 
    },

    { 
        id: 'foundation', 
        name: 'Full Coverage Foundation', 
        cat: 'makeup', 
        price: 32.00, 
        rating: 4.7, 
        reviews: 210, 
        tags: ['best'], 
        short: 'Flawless all-day finish', 
        desc: 'A buildable full coverage formula that evens out skin tone and blurs imperfections. Lightweight enough to feel comfortable from morning to night.', 
        details: ['Coverage: Full', 'Size: 30 ml', 'Finish: Natural', 'Suitable for all skin types'], 
        colors: [{ name: 'Ivory', hex: '#F3D9C4' }, { name: 'Beige', hex: '#E2B896' }, { name: 'Sand', hex: '#C99A74' }] 
    },

    { 
        id: 'concealer', 
        name: 'Liquid Concealer', 
        cat: 'makeup', 
        price: 15.00, 
        old: 21.00, 
        rating: 4.5, 
        reviews: 97, 
        tags: [], 
        short: 'Hides dark circles', 
        desc: 'A creamy, blendable formula that brightens the under-eye area and covers spots without creasing.', details: ['Coverage: Medium to full', 'Size: 7 ml', 'Doe-foot applicator'], 
        colors: [{ name: 'Light', hex: '#F1D3BC' }, { name: 'Medium', hex: '#D9AC88' }, { name: 'Deep', hex: '#A97652' }] },
    
    { 
        id: 'liquid-blush',
         name: 'Liquid Blush', 
         cat: 'makeup',
        price: 19.99, 
        rating: 4.8, 
        reviews: 152, 
        tags: ['new', 'best'], 
        short: 'Natural healthy glow', 
        desc: 'Highly pigmented liquid blush that melts into skin for a fresh, dewy flush. Blend with your fingers or a sponge.', details: ['Finish: Dewy', 'Size: 10 ml', 'Buildable color'], 
        colors: [{ name: 'Peach', hex: '#F4A582' }, { name: 'Pink', hex: '#EE7FA0' }] 
    },

    { 
        id: 'mascara', 
        name: 'Volumizing Mascara', 
        cat: 'makeup', 
        price: 24.00, 
        rating: 4.4, 
        reviews: 178, 
        tags: ['best'], 
        short: 'Bold, lifted lashes', 
        desc: 'The curved brush coats every lash from root to tip for instant volume and length. Smudge-resistant and easy to remove.', 
        details: ['Color: Black', 'Size: 10 ml', 'Smudge-resistant'] 
    },

    { id: 'highlighter', 
        name: 'Highlighter Powder', 
        cat: 'makeup', 
        price: 20.00, 
        old: 26.00, rating: 4.7, 
        reviews: 66, 
        tags: [], 
        short: 'Soft radiant shimmer', 
        desc: 'A finely milled powder that catches the light beautifully. Dust it on your cheekbones, brow bone and the center of your lips.', 
        details: ['Finish: Shimmer', 'Weight: 8 g', 'Long-lasting glow'], 
        colors: [{ name: 'Champagne', hex: '#E9CFA4' }, { name: 'Rose Gold', hex: '#E4A58F' }] 
    },

    { 
        id: 'eyeshadow-palette', 
        name: 'Eyeshadow Palette', 
        cat: 'makeup', 
        price: 32.00, 
        old: 38.00, 
        rating: 4.9, 
        reviews: 301, 
        tags: ['best', 'featured'], 
        short: '12 blendable shades', 
        desc: 'A versatile palette of matte and shimmer shades for everyday looks and evening glam. Smooth, long-wearing and easy to blend.', 
        details: ['12 shades', 'Finish: Matte and shimmer', 'Mirror included'] 
    },

    { 
        id: 'eyebrow-gel', 
        name: 'Eyebrow Gel', 
        cat: 'makeup', 
        price: 16.00, 
        rating: 4.3, 
        reviews: 54, 
        tags: [], 
        short: 'Defined, natural brows', 
        desc: 'A lightweight tinted gel that shapes and sets your brows in place all day without flaking.',
        details: ['Size: 5 ml', 'Waterproof', 'Spoolie brush'], 
        colors: [{ name: 'Brown', hex: '#7B5640' }, { name: 'Dark Brown', hex: '#4A3326' }] },
    { 
        id: 'setting-spray', 
        name: 'Makeup Setting Spray', 
        cat: 'makeup', 
        price: 18.00, old: 21.00, 
        rating: 4.6, 
        reviews: 112, 
        tags: [], 
        short: 'Keeps makeup fresh', 
        desc: 'A fine, weightless mist that locks makeup in place and leaves skin looking smooth and natural.',
        details: ['Size: 100 ml', 'Lasts up to 12 hours', 'Alcohol-free'] 
    },

    { 
        id: 'face-cleanser', 
        name: 'Facial Cleanser', 
        cat: 'skincare', 
        price: 25.00, 
        rating: 4.7, 
        reviews: 143, 
        tags: [], 
        short: 'Gentle daily cleansing', 
        desc: 'Removes dirt, oil and makeup without stripping your skin. Leaves it clean, balanced and comfortable.', 
        details: ['Size: 150 ml', 'pH balanced', 'Suitable for all skin types'] 
    },
    { 
        id: 'vitamin-c-serum', 
        name: 'Vitamin C Serum', 
        cat: 'skincare', 
        price: 30.00, 
        old: 36.00, 
        rating: 4.8, 
        reviews: 267, 
        tags: ['best', 'featured'], 
        short: 'Brightens dull skin', 
        desc: 'A lightweight serum rich in vitamin C that helps fade the look of dark spots and boosts natural radiance.', details: ['Size: 30 ml', '15% Vitamin C', 'Use in the morning'] 
    },

    { 
        id: 'face-cream', 
        name: 'Moisturizing Face Cream', 
        cat: 'skincare', 
        price: 29.00, 
        rating: 4.6, reviews: 188, 
        tags: [], 
        short: '24-hour hydration', 
        desc: 'A rich yet non-greasy cream that locks in moisture and strengthens the skin barrier throughout the day.', 
        details: ['Size: 50 ml', 'Fragrance-free', '24-hour hydration']
     },

    { 
        id: 'repair-shampoo', 
        name: 'Repair Shampoo', 
        cat: 'haircare', 
        price: 16.00, 
        rating: 4.5, 
        reviews: 73, 
        tags: ['new'], 
        short: 'Strength for damaged hair', 
        desc: 'A gentle shampoo that cleanses while helping repair dry and damaged hair for a smooth, shiny finish.', 
        details: ['Size: 250 ml', 'Sulfate-free', 'For all hair types'] 
    },

    { 
        id: 'hair-mask', 
        name: 'Nourishing Hair Mask', 
        cat: 'haircare', 
        price: 22.00, 
        old: 26.00, 
        rating: 4.8, 
        reviews: 95, 
        tags: ['featured'], 
        short: 'Deep care in 5 minutes', 
        desc: 'An intensive mask enriched with argan oil that restores softness and shine after just one use.',
        details: ['Size: 200 ml', 'Leave on 5 minutes', 'Argan oil formula'] },

    { 
        id: 'body-lotion', 
        name: 'Silky Body Lotion', 
        cat: 'bodycare', 
        price: 17.00, 
        rating: 4.6, 
        reviews: 61, 
        tags: [], 
        short: 'Soft skin all day', 
        desc: 'A fast-absorbing lotion with shea butter that leaves skin soft, smooth and lightly scented.', 
        details: ['Size: 250 ml', 'Shea butter', 'Non-greasy'] 
    },

    { 
        id: 'body-scrub', 
        name: 'Sugar Body Scrub', 
        cat: 'bodycare', 
        price: 19.00, 
        rating: 4.7, 
        reviews: 48, 
        tags: ['new'], 
        short: 'Smooth, glowing skin', 
        desc: 'A gentle sugar scrub that removes dull skin and leaves it silky smooth and nourished.', 
        details: ['Size: 200 g', 'Sugar and coconut oil', 'Use 2 times a week'] 
    },

    { 
        id: 'rose-perfume', 
        name: 'Rose Eau de Parfum', 
        cat: 'fragrance', 
        price: 48.00, 
        old: 58.00, 
        rating: 4.9, 
        reviews: 132, 
        tags: ['featured', 'best'], 
        short: 'A romantic floral scent', 
        desc: 'An elegant fragrance with notes of rose, peony and soft musk. Long-lasting and perfect for any season.', 
        details: ['Size: 50 ml', 'Notes: rose, peony, musk', 'Lasts 6 to 8 hours'] 
    },
    { 
        id: 'vanilla-mist', 
        name: 'Vanilla Body Mist', 
        cat: 'fragrance', 
        price: 21.00, 
        rating: 4.4, 
        reviews: 57,
        tags: [], 
        short: 'Light and sweet', 
        desc: 'A light, refreshing mist with warm vanilla and a hint of caramel for everyday wear.', 
        details: ['Size: 150 ml', 'Notes: vanilla, caramel', 'Lasts 3 to 4 hours'] 
    },

    { 
        id: 'brush-set', 
        name: 'Makeup Brush Set', 
        cat: 'accessories', 
        price: 34.00, 
        old: 42.00, 
        rating: 4.7, 
        reviews: 84, 
        tags: ['best'], 
        short: '10 soft brushes', 
        desc: 'A complete set of 10 soft, dense brushes for face and eyes, with a handy travel pouch.', 
        details: ['10 brushes', 'Vegan bristles', 'Travel pouch included'] 
    },

    { 
        id: 'beauty-sponge', 
        name: 'Beauty Sponge', 
        cat: 'accessories', 
        price: 9.00, 
        rating: 4.5, 
        reviews: 102, 
        tags: ['new'], 
        short: 'Seamless blending', 
        desc: 'A soft, bouncy sponge that blends foundation and concealer for a smooth, airbrushed finish.', 
        details: ['Latex-free', 'Use damp', 'Washable'] 
    }
];


PRODUCTS.forEach(p => {
    p.imgCount = p.imgCount || 4;
    p.tags = p.tags || [];
});

const money = n => '$' + Number(n).toFixed(2);
const getProduct = id => PRODUCTS.find(p => p.id === id);


const IMG_FOLDER = 'img/products/';
const IMG_EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
const IMG_PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">' +
    '<rect width="400" height="400" fill="#F8E8EC"/>' +
    '<g fill="none" stroke="#C2185B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".55">' +
    '<rect x="120" y="140" width="160" height="120" rx="12"/><circle cx="165" cy="185" r="14"/>' +
    '<path d="M130 250l50-45 35 30 25-20 30 35"/></g></svg>'
);

function imgBase(p, i) { return IMG_FOLDER + p.id + '-' + (i + 1); }

function imgTag(base, alt, extra) {
    return '<img src="' + base + '.' + IMG_EXTS[0] + '" data-base="' + base + '" data-try="0" alt="' + (alt || '') + '"' + (extra || '') + '>';
}



function handleImgError(img) {
    if (img.dataset.base) {
        const n = Number(img.dataset.try || 0) + 1;
        if (n < IMG_EXTS.length) {
            img.dataset.try = n;
            img.src = img.dataset.base + '.' + IMG_EXTS[n];
            return;
        }
        if (img.hasAttribute('data-remove')) {          // extra gallery thumbnail that does not exist
            const box = img.closest('.pd-thumbs');
            const btn = img.closest('.pd-thumb');
            if (btn) btn.remove();
            if (box && box.children.length < 2) box.classList.add('is-hidden');
            return;
        }
    }
    if (img.dataset.failed) return;
    img.dataset.failed = '1';
    img.src = IMG_PLACEHOLDER;
}
document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') handleImgError(e.target);
}, true);
document.querySelectorAll('img').forEach(img => {
    if (img.getAttribute('src') && img.complete && img.naturalWidth === 0) handleImgError(img);
});


// ---------- product cards ----------

function priceHTML(p) {
    return p.old
        ? '<span class="new-price">' + money(p.price) + '</span> <del class="old-price">' + money(p.old) + '</del>'
        : '<span class="new-price">' + money(p.price) + '</span>';
}

function cardHTML(p) {
    return '<div class="product-card" data-id="' + p.id + '" data-price="' + p.price.toFixed(2) + '" data-cat="' + p.cat + '">' +
        '<div class="product-img">' + imgTag(imgBase(p, 0), p.name) +
        (p.old ? '<span class="product-tag">SALE</span>' : '') + '</div>' +
        '<div class="product-info"><h4>' + p.name + '</h4>' +
        '<p class="product-desc">' + p.short + '</p>' +
        '<p class="product-price">' + priceHTML(p) + '</p>' +
        '<button class="add-to-cart">Add to Cart</button></div></div>';
}


function sellerHTML(p) {
    return '<div class="sellers-item" data-id="' + p.id + '" data-price="' + p.price.toFixed(2) + '">' +
        '<div class="sellers-img">' + imgTag(imgBase(p, 0), p.name) + '</div>' +
        '<div class="sellers-text"><h4>' + p.name + '</h4>' +
        '<p>' + priceHTML(p) + '</p>' +
        '<button class="add-to-cart">Add to Cart</button></div></div>';
}


function cartImg(i) {
    const p = getProduct(i.id);
    return p ? imgTag(imgBase(p, 0), i.name) : '<img src="' + IMG_PLACEHOLDER + '" alt="">';
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    //animation

    toast.offsetWidth; 
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2600);
}


// placeholder header - footer

const HEADER_HTML = `
<div class="top-bar">
    <p>Use code <strong>VELORA10</strong> for 10% off your first order</p>
    <a href="https://instagram.com/your_page" target="_blank" rel="noopener" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <path d="M17.5 6.5h.01"/>
        </svg>
        @velora-shop
    </a>
</div>

<nav class="navbar">
    <a href="home.html" class="logo">VELORA</a>

    <ul class="menu">
        <li><a href="home.html">HOME</a></li>

        <li class="s-ubmenu"><a href="shop.html">SHOP</a>
            <ul class="submenu">
                <li><a href="shop.html">All Products</a></li>
                <li><a href="shop.html?filter=new">New Arrivals</a></li>
                <li><a href="shop.html?filter=best">Best Sellers</a></li>
                <li><a href="shop.html?filter=sale">On Sale</a></li>
                <li><a href="shop.html?filter=featured">Featured Products</a></li>
            </ul>
        </li>

        <li class="s-ubmenu"><a href="categories.html">Categories</a>
            <ul class="submenu">
                <li><a href="categories.html">All Categories</a></li>
                <li><a href="shop.html?cat=makeup">Makeup</a></li>
                <li><a href="shop.html?cat=skincare">Skin Care</a></li>
                <li><a href="shop.html?cat=haircare">Hair Care</a></li>
                <li><a href="shop.html?cat=bodycare">Body Care</a></li>
                <li><a href="shop.html?cat=fragrance">Fragrance</a></li>
                <li><a href="shop.html?cat=accessories">Accessories</a></li>
            </ul>
        </li>

        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
    </ul>

    <div class="nav-icons">
        <a href="#" class="icon-link" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="7"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
        </a>
        <a href="#" class="icon-link" aria-label="Profile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
            </svg>
        </a>
        <a href="#" class="icon-link" aria-label="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 1.99-1.61L23 6H6"/>
            </svg>
            <span class="cart-count">0</span>
        </a>
    </div>
</nav>
`;

const FOOTER_HTML = `
<footer class="footer">

    <div class="footer-news">
        <div class="footer-news-text">
            <h3>Join the VELORA Club</h3>
            <p>Get 10% off your first order and be the first to know about new arrivals.</p>
        </div>
        <form class="footer-news-form">
            <input type="email" placeholder="Your email address" required aria-label="Email">
            <button type="submit">Subscribe</button>
        </form>
    </div>

    <div class="footer-main">

        <div class="footer-col footer-brand">
            <a href="home.html" class="footer-logo">VELORA</a>
            <p>Beauty essentials made to help you glow every day. Cruelty-free, gentle and loved by thousands.</p>
            <div class="footer-social">
                <a href="https://instagram.com/velora-shop" target="_blank" rel="noopener" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <path d="M17.5 6.5h.01"/>
                    </svg>
                </a>
                <a href="#" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                </a>
                <a href="#" aria-label="X">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4 4l16 16M20 4L4 20"/>
                    </svg>
                </a>
                <a href="#" aria-label="YouTube">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="5" width="20" height="14" rx="4"/>
                        <path d="M10 9l5 3-5 3z"/>
                    </svg>
                </a>
            </div>
        </div>

        <div class="footer-col">
            <h5>Shop</h5>
            <ul>
                <li><a href="shop.html">All Products</a></li>
                <li><a href="shop.html?filter=new">New Arrivals</a></li>
                <li><a href="shop.html?filter=best">Best Sellers</a></li>
                <li><a href="shop.html?filter=sale">On Sale</a></li>
            </ul>
        </div>

        <div class="footer-col">
            <h5>Categories</h5>
            <ul>
                <li><a href="shop.html?cat=makeup">Makeup</a></li>
                <li><a href="shop.html?cat=skincare">Skin Care</a></li>
                <li><a href="shop.html?cat=haircare">Hair Care</a></li>
                <li><a href="shop.html?cat=bodycare">Body Care</a></li>
                <li><a href="shop.html?cat=fragrance">Fragrance</a></li>
            </ul>
        </div>

        <div class="footer-col">
            <h5>Help</h5>
            <ul>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="contact.html#faq">Shipping Info</a></li>
                <li><a href="contact.html#faq">Easy Returns</a></li>
                <li><a href="contact.html#faq">FAQ</a></li>
                <li><a href="cart.html">Your Cart</a></li>
            </ul>
        </div>

    </div>

    <div class="footer-bottom">
        <p>&copy; 2026 VELORA. All rights reserved. Demo project.</p>
        <div class="footer-pay">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>PayPal</span>
        </div>
    </div>

    <button class="back-top" aria-label="Back to top">&#8593;</button>
</footer>
`;

const headerSlot = document.getElementById('site-header');
if (headerSlot) headerSlot.outerHTML = HEADER_HTML;

const footerSlot = document.getElementById('site-footer');
if (footerSlot) footerSlot.outerHTML = FOOTER_HTML;

//home - shop = color link

(function markActiveLink() {
    let page = location.pathname.split('/').pop() || 'home.html';
    if (page === 'product.html') page = 'shop.html';
    document.querySelectorAll('.menu > li > a').forEach(a => {
        if (a.getAttribute('href') === page) a.classList.add('active');
    });
})();


// mobile menu

let mobilePanel = null;
let mobileOverlay = null;

function openMobile() {
    if (!mobilePanel) return;
    mobilePanel.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeMobile() {
    if (!mobilePanel) return;
    mobilePanel.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

(function setupMobileMenu() {
    const nav = document.querySelector('.navbar');
    const menu = nav ? nav.querySelector('.menu') : null;
    if (!menu) return;

    // Hamburgar icon
    const toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.setAttribute('aria-label', 'Open menu');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    nav.insertBefore(toggle, nav.firstChild);

    // Drak background panel

    mobileOverlay = document.createElement('div');
    mobileOverlay.className = 'mobile-overlay';

    mobilePanel = document.createElement('aside');
    mobilePanel.className = 'mobile-menu';
    mobilePanel.setAttribute('aria-label', 'Mobile menu');
    mobilePanel.innerHTML =
        '<div class="mobile-head"><a href="home.html" class="logo">VELORA</a>' +
        '<button class="mobile-close" aria-label="Close menu">&times;</button></div>' +
        '<ul class="mobile-list"></ul>';

    const list = mobilePanel.querySelector('.mobile-list');
    menu.querySelectorAll(':scope > li').forEach(li => {
        const link = li.querySelector(':scope > a');
        const sub = li.querySelector(':scope > .submenu');
        const item = document.createElement('li');

        if (sub) {
            item.className = 'has-sub';
            item.innerHTML =
                '<button class="mobile-parent">' + link.textContent.trim() + '<span class="mobile-arrow"></span></button>' +
                '<ul class="mobile-sub">' + sub.innerHTML + '</ul>';
        } else {
            item.innerHTML = '<a href="' + link.getAttribute('href') + '">' + link.textContent.trim() + '</a>';
        }
        list.appendChild(item);
    });

    document.body.appendChild(mobileOverlay);
    document.body.appendChild(mobilePanel);

    toggle.addEventListener('click', openMobile);
    mobileOverlay.addEventListener('click', closeMobile);               
    mobilePanel.querySelector('.mobile-close').addEventListener('click', closeMobile);

    mobilePanel.addEventListener('click', (e) => {
        const parent = e.target.closest('.mobile-parent');
        if (parent) {                                                   
            parent.parentElement.classList.toggle('open');
            return;
        }
        if (e.target.closest('a')) closeMobile();                        
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) closeMobile();
    });
})();


// hero slider

if (document.querySelector('.hero-slider')) {

    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    const slider = document.querySelector('.hero-slider');

    let current = 0;
    let timer;
    let hovering = false;

    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        dot.addEventListener('click', () => {
            showSlide(i);
            restartAutoPlay();
        });
        dotsContainer.appendChild(dot);
    });
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');

        current = (index + slides.length) % slides.length;

        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function startAutoPlay() {
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 5000);
    }
    function restartAutoPlay() {
        clearInterval(timer);
        if (!hovering) startAutoPlay();
    }

    nextBtn.addEventListener('click', () => { showSlide(current + 1); restartAutoPlay(); });
    prevBtn.addEventListener('click', () => { showSlide(current - 1); restartAutoPlay(); });

    slider.addEventListener('mouseenter', () => { hovering = true; clearInterval(timer); });
    slider.addEventListener('mouseleave', () => { hovering = false; startAutoPlay(); });

    showSlide(0);
    startAutoPlay();
}


// best seller 

if (document.querySelector('.sellers')) {

    const sellersRow = document.querySelector('.sellers');
    sellersRow.innerHTML = PRODUCTS.filter(p => p.tags.includes('best')).map(sellerHTML).join('');
    const sellersPrev = document.querySelector('.sellers-prev');
    const sellersNext = document.querySelector('.sellers-next');

    function sellersStep() {
        const item = sellersRow.querySelector('.sellers-item');
        const gap = parseInt(getComputedStyle(sellersRow).gap) || 30;
        const itemWidth = item.offsetWidth + gap;
        const visible = Math.max(1, Math.floor(sellersRow.clientWidth / itemWidth));
        return itemWidth * visible;
    }

    sellersNext.addEventListener('click', () => {
        sellersRow.scrollBy({ left: sellersStep(), behavior: 'smooth' });
    });
    sellersPrev.addEventListener('click', () => {
        sellersRow.scrollBy({ left: -sellersStep(), behavior: 'smooth' });
    });

    function updateSellersButtons() {
        const maxScroll = sellersRow.scrollWidth - sellersRow.clientWidth;
        const pos = Math.abs(sellersRow.scrollLeft);
        sellersPrev.disabled = pos <= 1;
        sellersNext.disabled = pos >= maxScroll - 1;
    }

    sellersRow.addEventListener('scroll', updateSellersButtons);
    window.addEventListener('resize', updateSellersButtons);
    updateSellersButtons();
}


// all page scroll

const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
}

const revealEls = document.querySelectorAll('.sec1, .sec2, .sec3, .sec4, .sec5');
if (revealEls.length) {
    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach(el => revealObserver.observe(el));
}


// cart

const CART_KEY = 'velora-cart';
const PROMO_KEY = 'velora-promo';

let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
cart = cart.map(i => ({ ...i, key: i.key || i.id }));

let promoApplied = localStorage.getItem(PROMO_KEY) === 'VELORA10';

document.body.insertAdjacentHTML('beforeend', `
    <div class="cart-overlay"></div>
    <aside class="cart-drawer" aria-label="Shopping cart">
        <div class="cart-head">
            <h3>Your Cart</h3>
            <button class="cart-close" aria-label="Close cart">&times;</button>
        </div>
        <div class="cart-items"></div>
        <div class="cart-foot">
            <div class="cart-total"><span>Subtotal</span><strong>$0.00</strong></div>
            <a href="cart.html" class="cart-view">View Cart</a>
            <button class="cart-checkout">Checkout</button>
        </div>
    </aside>
`);

const cartBtn = document.querySelector('.icon-link[aria-label="Cart"]');
const cartDrawer = document.querySelector('.cart-drawer');
const cartOverlay = document.querySelector('.cart-overlay');
const cartItemsEl = document.querySelector('.cart-items');
const cartTotalEl = document.querySelector('.cart-total strong');

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

function addToCart(product, qty = 1) {
    const found = cart.find(i => i.key === product.key);
    if (found) found.qty += qty;
    else cart.push({ ...product, qty });
    saveCart();
    renderCart();
    openCart();
}

function cartTotals() {
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const after = subtotal - discount;
    const shipping = cart.length === 0 ? 0 : (after >= 50 ? 0 : 5);
    return { subtotal, discount, shipping, total: after + shipping };
}

function renderCart() {
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => { el.textContent = count; });

    // side panel

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    } else {
        cartItemsEl.innerHTML = cart.map(i => `
            <div class="cart-item">
                ${cartImg(i)}
                <div class="cart-item-info">
                    <h4>${i.name}</h4>
                    ${i.color ? '<small class="cart-item-variant">Shade: ' + i.color + '</small>' : ''}
                    <span>${money(i.price)}</span>
                    <div class="qty">
                        <button data-action="dec" data-key="${i.key}" aria-label="Decrease">&minus;</button>
                        <span>${i.qty}</span>
                        <button data-action="inc" data-key="${i.key}" aria-label="Increase">+</button>
                    </div>
                </div>
                <button class="cart-remove" data-action="remove" data-key="${i.key}" aria-label="Remove">&times;</button>
            </div>
        `).join('');
    }
    cartTotalEl.textContent = money(cartTotals().subtotal);

    renderCartPage();
}

// cart page

function renderCartPage() {
    const list = document.querySelector('.cart-page-list');
    if (!list) return;

    const page = document.querySelector('.cart-page');
    const summary = document.querySelector('.cart-summary');

    if (cart.length === 0) {
        page.classList.add('empty');
        summary.classList.add('is-hidden');
        list.innerHTML = '<div class="cart-page-empty"><h3>Your cart is empty</h3><p>Looks like you have not added anything yet.</p><a href="shop.html" class="about-btn">Start Shopping</a></div>';
        return;
    }

    page.classList.remove('empty');
    summary.classList.remove('is-hidden');

    list.innerHTML = cart.map(i => `
        <div class="cart-row">
            ${cartImg(i)}
            <div class="cart-row-info">
                <h4><a href="product.html?id=${i.id}">${i.name}</a></h4>
                ${i.color ? '<small class="cart-item-variant">Shade: ' + i.color + '</small>' : ''}
                <span class="cart-row-price">${money(i.price)}</span>
            </div>
            <div class="qty">
                <button data-action="dec" data-key="${i.key}" aria-label="Decrease">&minus;</button>
                <span>${i.qty}</span>
                <button data-action="inc" data-key="${i.key}" aria-label="Increase">+</button>
            </div>
            <strong class="cart-row-total">${money(i.price * i.qty)}</strong>
            <button class="cart-row-remove" data-action="remove" data-key="${i.key}" aria-label="Remove">&times;</button>
        </div>
    `).join('');

    const t = cartTotals();
    document.querySelector('.sum-subtotal').textContent = money(t.subtotal);
    document.querySelector('.sum-discount').textContent = '-' + money(t.discount);
    document.querySelector('.sum-discount-row').classList.toggle('is-hidden', !promoApplied);
    document.querySelector('.sum-shipping').textContent = t.shipping === 0 ? 'Free' : money(t.shipping);
    document.querySelector('.sum-total').textContent = money(t.total);
}

document.addEventListener('click', (e) => {
   
    const addBtn = e.target.closest('.add-to-cart');
    if (addBtn) {
        const card = addBtn.closest('[data-id]');
        const p = getProduct(card.dataset.id);
        const color = p && p.colors ? p.colors[0].name : '';
        addToCart({
            key: card.dataset.id + (color ? '|' + color : ''),
            id: card.dataset.id,
            name: p ? p.name : card.querySelector('h4').textContent,
            price: p ? p.price : parseFloat(card.dataset.price),
            color: color
        });
        return;
    }

    // side panet & cart controls - remove +-

    const act = e.target.closest('[data-action]');
    if (act) {
        const item = cart.find(i => i.key === act.dataset.key);
        if (!item) return;

        if (act.dataset.action === 'inc') item.qty++;
        if (act.dataset.action === 'dec') item.qty--;
        if (act.dataset.action === 'remove') item.qty = 0;

        cart = cart.filter(i => i.qty > 0);
        saveCart();
        renderCart();
        return;
    }

    // Discount code
    if (e.target.closest('.promo-apply')) {
        const code = document.querySelector('.promo-input').value.trim().toUpperCase();
        if (code === 'VELORA10') {
            promoApplied = true;
            localStorage.setItem(PROMO_KEY, 'VELORA10');
            renderCart();
            showToast('Promo code applied: 10% off');
        } else {
            showToast('This promo code is not valid');
        }
        return;
    }

    if (e.target.closest('.cart-close') || e.target.closest('.cart-overlay')) closeCart();
    if (e.target.closest('.cart-checkout')) showToast('This is a demo store, so checkout is not connected.');
});

if (cartBtn) cartBtn.addEventListener('click', (e) => { e.preventDefault(); openCart(); });

renderCart();


// search  

document.body.insertAdjacentHTML('beforeend', `
    <div class="search-overlay"></div>
    <div class="search-panel" role="dialog" aria-label="Search">
        <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="7"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" class="search-input" placeholder="Search products..." autocomplete="off">
            <button class="search-close" aria-label="Close search">&times;</button>
        </div>
        <div class="search-results"></div>
    </div>
`);

const searchBtn = document.querySelector('.icon-link[aria-label="Search"]');
const searchPanel = document.querySelector('.search-panel');
const searchOverlay = document.querySelector('.search-overlay');
const searchInput = document.querySelector('.search-input');
const searchResults = document.querySelector('.search-results');

function openSearch() {
    searchPanel.classList.add('open');
    searchOverlay.classList.add('open');
    searchInput.value = '';
    renderSearch('');
    setTimeout(() => searchInput.focus(), 300);
}
function closeSearch() {
    searchPanel.classList.remove('open');
    searchOverlay.classList.remove('open');
}

function renderSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
        searchResults.innerHTML = '<p class="search-hint">Type to search our products</p>';
        return;
    }

    const found = PRODUCTS.filter(p =>
        (p.name + ' ' + p.short + ' ' + CATEGORIES[p.cat].label).toLowerCase().includes(q)
    );

    if (found.length === 0) {
        searchResults.innerHTML = '<p class="search-hint">No products found</p>';
        return;
    }

    searchResults.innerHTML = found.slice(0, 6).map(p => `
        <div class="search-result" data-go="${p.id}">
            ${imgTag(imgBase(p, 0), '')}
            <div>
                <h4>${p.name}</h4>
                <span>${money(p.price)}</span>
            </div>
        </div>
    `).join('');
}

if (searchBtn) searchBtn.addEventListener('click', (e) => { e.preventDefault(); openSearch(); });
searchInput.addEventListener('input', () => renderSearch(searchInput.value));
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInput.value.trim()) {
        location.href = 'shop.html?q=' + encodeURIComponent(searchInput.value.trim());
    }
});
searchResults.addEventListener('click', (e) => {
    const row = e.target.closest('.search-result');
    if (row) location.href = 'product.html?id=' + row.dataset.go;
});
searchOverlay.addEventListener('click', closeSearch);
document.querySelector('.search-close').addEventListener('click', closeSearch);


// profile - log in - sign in
document.body.insertAdjacentHTML('beforeend', `
    <div class="auth-overlay"></div>
    <div class="auth-modal" role="dialog" aria-label="Account">
        <button class="auth-close" aria-label="Close">&times;</button>

        <div class="auth-guest">
            <div class="auth-tabs">
                <button class="auth-tab active" data-tab="login">Login</button>
                <button class="auth-tab" data-tab="signup">Sign Up</button>
            </div>

            <form class="auth-form" data-form="login">
                <input type="email" placeholder="Email" required>
                <input type="password" placeholder="Password" required>
                <button type="submit">Login</button>
            </form>

            <form class="auth-form is-hidden" data-form="signup">
                <input type="text" placeholder="Full name" required>
                <input type="email" placeholder="Email" required>
                <input type="password" placeholder="Password" required minlength="6">
                <button type="submit">Create Account</button>
            </form>
        </div>

        <div class="auth-user is-hidden">
            <h3>Hello, <span class="auth-name"></span></h3>
            <p>You are signed in (demo)</p>
            <button class="auth-logout">Log out</button>
        </div>
    </div>
`);

const USER_KEY = 'velora-user';
let user = null;
try { user = JSON.parse(localStorage.getItem(USER_KEY)); } catch (e) { user = null; }

const profileBtn = document.querySelector('.icon-link[aria-label="Profile"]');
const authModal = document.querySelector('.auth-modal');
const authOverlay = document.querySelector('.auth-overlay');
const authGuest = document.querySelector('.auth-guest');
const authUser = document.querySelector('.auth-user');
const authName = document.querySelector('.auth-name');

function renderAuth() {
    authGuest.classList.toggle('is-hidden', !!user);
    authUser.classList.toggle('is-hidden', !user);
    if (user) authName.textContent = user.name;
}
function openAuth() {
    renderAuth();
    authModal.classList.add('open');
    authOverlay.classList.add('open');
}
function closeAuth() {
    authModal.classList.remove('open');
    authOverlay.classList.remove('open');
}

document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.auth-form').forEach(f => {
            f.classList.toggle('is-hidden', f.dataset.form !== tab.dataset.tab);
        });
    });
});

document.querySelector('[data-form="login"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    user = { name: email.split('@')[0], email };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    renderAuth();
});
document.querySelector('[data-form="signup"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input');
    user = { name: inputs[0].value, email: inputs[1].value };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    renderAuth();
});
document.querySelector('.auth-logout').addEventListener('click', () => {
    user = null;
    localStorage.removeItem(USER_KEY);
    renderAuth();
});

if (profileBtn) profileBtn.addEventListener('click', (e) => { e.preventDefault(); openAuth(); });
authOverlay.addEventListener('click', closeAuth);
document.querySelector('.auth-close').addEventListener('click', closeAuth);


// footer
const newsForm = document.querySelector('.footer-news-form');
if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsForm.classList.add('done');
        newsForm.innerHTML = 'Thank you for subscribing!';
    });
}

const backTop = document.querySelector('.back-top');
if (backTop) {
    window.addEventListener('scroll', () => {
        backTop.classList.toggle('show', window.scrollY > 600);
    });
    backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


// shop page - category - filter - search - sorting

if (document.querySelector('.shop-grid')) {

    const grid = document.querySelector('.shop-grid');
    const filtersEl = document.querySelector('.shop-filters');
    const sortSelect = document.querySelector('.sort-select');
    const shopSearch = document.querySelector('.shop-search');
    const countEl = document.querySelector('.shop-count');
    const bannerTitle = document.querySelector('.shop-banner h1');
    const bannerText = document.querySelector('.shop-banner-text');
    const crumb = document.querySelector('.crumb');

    const params = new URLSearchParams(location.search);
    const tagTitles = {
        new: 'New Arrivals', best: 'Best Sellers', sale: 'On Sale', featured: 'Featured Products'
    };

    const state = {
        cat: CATEGORIES[params.get('cat')] ? params.get('cat') : 'all',
        tag: tagTitles[params.get('filter')] ? params.get('filter') : '',
        q: (params.get('q') || '').toLowerCase()
    };
    shopSearch.value = params.get('q') || '';

    filtersEl.innerHTML =
        '<button class="filter-btn" data-cat="all">All</button>' +
        Object.keys(CATEGORIES).map(k =>
            '<button class="filter-btn" data-cat="' + k + '">' + CATEGORIES[k].label + '</button>'
        ).join('');

    function renderShop() {
        let list = PRODUCTS.filter(p => {
            const catOk = state.cat === 'all' || p.cat === state.cat;
            const tagOk = !state.tag || (state.tag === 'sale' ? !!p.old : p.tags.includes(state.tag));
            const qOk = !state.q || (p.name + ' ' + p.short).toLowerCase().includes(state.q);
            return catOk && tagOk && qOk;
        });

        const sortBy = sortSelect.value;
        if (sortBy === 'low') list.sort((a, b) => a.price - b.price);
        else if (sortBy === 'high') list.sort((a, b) => b.price - a.price);
        else if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

        grid.innerHTML = list.length
            ? list.map(cardHTML).join('')
            : '<p class="shop-empty">No products found</p>';
        countEl.textContent = list.length + ' products';

        // banner title

        let title = 'Shop';
        let text = 'Discover all our beauty essentials';
        if (state.tag) { title = tagTitles[state.tag]; text = 'Handpicked favorites just for you'; }
        else if (state.cat !== 'all') { title = CATEGORIES[state.cat].label; text = CATEGORIES[state.cat].text; }
        bannerTitle.textContent = title;
        bannerText.textContent = text;
        crumb.textContent = title;
        document.title = title + ' | VELORA';

        filtersEl.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.cat === state.cat);
        });
    }

    filtersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        state.cat = btn.dataset.cat;
        state.tag = '';
        renderShop();
    });
    sortSelect.addEventListener('change', renderShop);
    shopSearch.addEventListener('input', () => {
        state.q = shopSearch.value.trim().toLowerCase();
        renderShop();
    });

    renderShop();
}


// product page

if (document.querySelector('.product-detail')) {

    const pdId = new URLSearchParams(location.search).get('id');
    const p = getProduct(pdId);
    const pdSection = document.querySelector('.product-detail');

    if (!p) {
        pdSection.innerHTML = '<p class="pd-notfound">Product not found. <a href="shop.html">Back to shop</a></p>';
        document.querySelector('.pd-tabs').classList.add('is-hidden');
        document.querySelector('.pd-related').classList.add('is-hidden');
    } else {
        const info = CATEGORIES[p.cat];
        document.title = p.name + ' | VELORA';
        document.querySelector('.pd-crumb').textContent = p.name;
        document.querySelector('.pd-cat').textContent = info.label;
        document.querySelector('.pd-name').textContent = p.name;
        document.querySelector('.pd-short').textContent = p.short;

        // stars

        const full = Math.round(p.rating);
        document.querySelector('.pd-stars').textContent = '\u2605'.repeat(full) + '\u2606'.repeat(5 - full);
        document.querySelector('.pd-reviews').textContent = p.rating.toFixed(1) + ' (' + p.reviews + ' reviews)';

        // price

        const priceEl = document.querySelector('.pd-price');
        if (p.old) {
            const off = Math.round((p.old - p.price) / p.old * 100);
            priceEl.innerHTML = money(p.price) + ' <del>' + money(p.old) + '</del> <span class="pd-save">Save ' + off + '%</span>';
            const tag = document.querySelector('.pd-tag');
            tag.textContent = 'SALE';
            tag.classList.remove('is-hidden');
        } else {
            priceEl.textContent = money(p.price);
        }

        // gallery

        const mainImg = document.querySelector('.pd-main-img img');
        const thumbs = document.querySelector('.pd-thumbs');
        mainImg.alt = p.name;
        mainImg.dataset.base = imgBase(p, 0);
        mainImg.dataset.try = '0';
        mainImg.src = imgBase(p, 0) + '.' + IMG_EXTS[0];

        let thumbsHtml = '';
        for (let i = 0; i < p.imgCount; i++) {
            thumbsHtml += '<button class="pd-thumb' + (i === 0 ? ' active' : '') + '">' +
                imgTag(imgBase(p, i), '', ' data-remove') + '</button>';
        }
        thumbs.innerHTML = thumbsHtml;
        thumbs.addEventListener('click', (e) => {
            const btn = e.target.closest('.pd-thumb');
            if (!btn) return;
            const t = btn.querySelector('img');
            thumbs.querySelectorAll('.pd-thumb').forEach(x => x.classList.remove('active'));
            btn.classList.add('active');
            delete mainImg.dataset.failed;
            mainImg.dataset.base = t.dataset.base;
            mainImg.dataset.try = t.dataset.try;
            mainImg.src = t.src;
        });


        // color selection


        let selectedColor = '';
        if (p.colors) {
            selectedColor = p.colors[0].name;
            const colorBox = document.querySelector('.pd-colors');
            const colorName = document.querySelector('.pd-color-name');
            const swatches = document.querySelector('.pd-swatches');

            colorBox.classList.remove('is-hidden');
            colorName.textContent = selectedColor;
            swatches.innerHTML = p.colors.map((c, i) =>
                '<button class="pd-swatch' + (i === 0 ? ' active' : '') + '" style="background:' + c.hex + '" data-name="' + c.name + '" title="' + c.name + '" aria-label="' + c.name + '"></button>'
            ).join('');
            swatches.addEventListener('click', (e) => {
                const btn = e.target.closest('.pd-swatch');
                if (!btn) return;
                swatches.querySelectorAll('.pd-swatch').forEach(s => s.classList.remove('active'));
                btn.classList.add('active');
                selectedColor = btn.dataset.name;
                colorName.textContent = selectedColor;
            });
        }

        // tabs
        document.querySelector('[data-panel="description"]').textContent = p.desc;
        document.querySelector('.pd-details-list').innerHTML = p.details.map(d => '<li>' + d + '</li>').join('');
        document.querySelector('[data-panel="how"]').textContent = info.how;
        document.querySelector('[data-panel="ingredients"]').textContent = info.ingredients;

        document.querySelectorAll('.pd-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.pd-tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.pd-tab-panel').forEach(panel => panel.classList.remove('active'));
                btn.classList.add('active');
                document.querySelector('[data-panel="' + btn.dataset.tab + '"]').classList.add('active');
            });
        });

        // add to cart

        let pdQty = 1;
        const qtyNum = document.querySelector('.pd-qty-num');
        document.querySelector('.pd-qty-minus').addEventListener('click', () => {
            if (pdQty > 1) { pdQty--; qtyNum.textContent = pdQty; }
        });
        document.querySelector('.pd-qty-plus').addEventListener('click', () => {
            if (pdQty < 10) { pdQty++; qtyNum.textContent = pdQty; }
        });
        document.querySelector('.pd-add').addEventListener('click', () => {
            addToCart({
                key: p.id + (selectedColor ? '|' + selectedColor : ''),
                id: p.id,
                name: p.name,
                price: p.price,
                color: selectedColor
            }, pdQty);
        });

        // related products

        const others = PRODUCTS.filter(x => x.id !== p.id);
        const related = others.filter(x => x.cat === p.cat).concat(others.filter(x => x.cat !== p.cat)).slice(0, 4);
        document.querySelector('.pd-related-grid').innerHTML = related.map(cardHTML).join('');
    }
}


// contact form

if (document.querySelector('.contact-form')) {
    const contactForm = document.querySelector('.contact-form');
    const contactSuccess = document.querySelector('.contact-success');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactForm.classList.add('is-hidden');
        contactSuccess.classList.remove('is-hidden');
    });
}


// product img or name click

document.addEventListener('click', (e) => {
    const target = e.target.closest('.product-img, .sellers-img, .product-info h4, .sellers-text h4');
    if (!target) return;
    const card = target.closest('[data-id]');
    if (card) location.href = 'product.html?id=' + card.dataset.id;
});


// close panels on ESC

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); closeSearch(); closeAuth(); closeMobile(); }
});

// dark mode
(function setupTheme() {
    const saved = localStorage.getItem('velora-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));

    const icons = document.querySelector('.nav-icons');
    if (!icons) return;

    const btn = document.createElement('button');
    btn.className = 'icon-link theme-toggle';
    btn.setAttribute('aria-label', 'Toggle dark mode');
    btn.innerHTML =
        '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
        '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    icons.insertBefore(btn, icons.firstChild);

    btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('velora-theme', next);
    });
})();