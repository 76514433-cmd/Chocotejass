/* ==========================================================================
   CHOCOTEJAS ANITA - SCRIPT WITH IMAGE FALLBACKS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCart();
});

let cart = [];

const FALLBACK_IMG = "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=500&q=80";

function initCart() {
    const openBtn = document.getElementById('cart-open-btn');
    const closeBtn = document.getElementById('cart-close-btn');
    const modal = document.getElementById('cart-modal');

    if (openBtn && modal) {
        openBtn.addEventListener('click', () => modal.classList.add('active'));
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }
}

function addToCart(id, title, price, img) {
    // If img is undefined or relative, grab it from DOM or use fallback
    let imgSrc = img;
    const cardImg = document.querySelector(`[onclick*="addToCart(${id}"]`)?.closest('.product-item')?.querySelector('img')?.src;
    if (cardImg) {
        imgSrc = cardImg;
    }

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, title, price, img: imgSrc || FALLBACK_IMG, qty: 1 });
    }
    renderCart();

    const modal = document.getElementById('cart-modal');
    if (modal) modal.classList.add('active');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function renderCart() {
    const cartCount = document.getElementById('cart-count');
    const cartBody = document.getElementById('cart-body');
    const totalPriceEl = document.getElementById('cart-total-price');

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (cartCount) cartCount.innerText = totalQty;
    if (totalPriceEl) totalPriceEl.innerText = `S/ ${totalPrice.toFixed(2)}`;

    if (!cartBody) return;

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div style="text-align:center; padding:3rem 1rem; color:#cfbeab;">
                <i class="fa-solid fa-cookie-bite" style="font-size:3rem; color:#e5a93c; margin-bottom:1rem;"></i>
                <p>Tu carrito está vacío</p>
                <span style="font-size:0.85rem;">¡Selecciona deliciosas chocotejas para armar tu pedido!</span>
            </div>
        `;
    } else {
        cartBody.innerHTML = cart.map(item => `
            <div class="cart-item-row">
                <img src="${item.img}" alt="${item.title}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}'">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">S/ ${item.price.toFixed(2)} x ${item.qty}</div>
                </div>
                <button onclick="removeFromCart(${item.id})" style="background:none; color:#e74c3c; font-size:1.1rem; cursor:pointer;">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');
    }
}

function sendOrderToWhatsApp() {
    if (cart.length === 0) {
        alert('Por favor agrega al menos una chocoteja a tu carrito.');
        return;
    }

    const userName = document.getElementById('user-name').value.trim() || 'Cliente';
    const userNotes = document.getElementById('user-notes').value.trim();

    let text = `*¡HOLA CHOCOTEJAS ANITA!* 🍫✨\n`;
    text += `Deseo realizar un pedido desde la página web:\n\n`;
    text += `👤 *Cliente:* ${userName}\n`;
    text += `📍 *Ubicación de entrega / recojo:* JR ciro alegria Nª 715 Bagua grande -Amazonas\n\n`;
    text += `🛒 *DETALLE DEL PEDIDO:*\n`;

    let total = 0;
    cart.forEach((item, index) => {
        const sub = item.price * item.qty;
        total += sub;
        text += `${index + 1}. ${item.title} (x${item.qty}) - S/ ${sub.toFixed(2)}\n`;
    });

    text += `\n💰 *TOTAL A PAGAR:* S/ ${total.toFixed(2)}\n`;

    if (userNotes) {
        text += `📝 *Nota:* ${userNotes}\n`;
    }

    text += `\n"Somos un emprendimiento dedicado a la elaboracion de deliciosas chocotejas preparadas con ingredientes de excelente calidad y mucho cariño" ❤️\n`;
    text += `Quedo atento a la confirmación. ¡Muchas gracias!`;

    const url = `https://wa.me/51926043167?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}
