/**
 * SIMULADOR DE CARRITO / PEDIDO INTERACTIVO
 * Panadería Artesanal "Masa & Origen"
 */

class CartManager {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('bakery_cart')) || [];
    this.initElements();
    this.bindEvents();
    this.updateUI();
  }

  initElements() {
    this.cartDrawer = document.getElementById('cart-drawer');
    this.cartOverlay = document.getElementById('cart-drawer-overlay');
    this.cartToggleBtns = document.querySelectorAll('.cart-toggle-trigger');
    this.cartCloseBtn = document.getElementById('cart-close-btn');
    this.cartItemsList = document.getElementById('cart-items-list');
    this.cartTotalElement = document.getElementById('cart-total-price');
    this.cartBadgeCounts = document.querySelectorAll('.cart-badge-count');
    this.checkoutBtn = document.getElementById('checkout-btn');
  }

  bindEvents() {
    // Abrir Carrito
    this.cartToggleBtns.forEach(btn => {
      btn.addEventListener('click', () => this.openCart());
    });

    // Cerrar Carrito
    if (this.cartCloseBtn) {
      this.cartCloseBtn.addEventListener('click', () => this.closeCart());
    }

    if (this.cartOverlay) {
      this.cartOverlay.addEventListener('click', () => this.closeCart());
    }

    // Cerrar con tecla Escape (Accesibilidad)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.cartDrawer && this.cartDrawer.classList.contains('active')) {
        this.closeCart();
      }
    });

    // Simular Pedido / Checkout
    if (this.checkoutBtn) {
      this.checkoutBtn.addEventListener('click', () => this.handleCheckout());
    }
  }

  openCart() {
    if (this.cartDrawer && this.cartOverlay) {
      this.cartDrawer.classList.add('active');
      this.cartOverlay.classList.add('active');
      this.cartDrawer.setAttribute('aria-hidden', 'false');
    }
  }

  closeCart() {
    if (this.cartDrawer && this.cartOverlay) {
      this.cartDrawer.classList.remove('active');
      this.cartOverlay.classList.remove('active');
      this.cartDrawer.setAttribute('aria-hidden', 'true');
    }
  }

  addItem(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        alt: product.alt,
        quantity: 1
      });
    }

    this.saveCart();
    this.updateUI();
    this.openCart();
  }

  updateQuantity(productId, delta) {
    const item = this.cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.cart = this.cart.filter(i => i.id !== productId);
    }

    this.saveCart();
    this.updateUI();
  }

  saveCart() {
    localStorage.setItem('bakery_cart', JSON.stringify(this.cart));
  }

  updateUI() {
    // Actualizar contadores
    const totalCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    this.cartBadgeCounts.forEach(badge => {
      badge.textContent = totalCount;
    });

    // Actualizar lista de productos en el Drawer
    if (!this.cartItemsList) return;

    if (this.cart.length === 0) {
      this.cartItemsList.innerHTML = `<p class="text-center" style="color: var(--text-muted); margin-top: 2rem;">Tu carrito está vacío 🥐</p>`;
      if (this.cartTotalElement) this.cartTotalElement.textContent = '$0.00';
      return;
    }

    let totalPrice = 0;
    this.cartItemsList.innerHTML = this.cart.map(item => {
      const itemSubtotal = item.price * item.quantity;
      totalPrice += itemSubtotal;

      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.alt}" class="cart-item-img">
          <div class="cart-item-details">
            <h4 class="cart-item-title">${item.name}</h4>
            <span class="cart-item-price">$${item.price.toFixed(2)} c/u</span>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="window.cartInstance.updateQuantity(${item.id}, -1)">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" onclick="window.cartInstance.updateQuantity(${item.id}, 1)">+</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (this.cartTotalElement) {
      this.cartTotalElement.textContent = `$${totalPrice.toFixed(2)}`;
    }
  }

  handleCheckout() {
    if (this.cart.length === 0) {
      alert('Añade al menos un producto a tu pedido antes de proceder.');
      return;
    }

    alert('🎉 ¡Gracias por tu pedido! Estamos horneando tus productos con amor. Te contactaremos pronto.');
    this.cart = [];
    this.saveCart();
    this.updateUI();
    this.closeCart();
  }
}

/**
 * Conecta los botones "Agregar al Carrito" generados dinámicamente
 */
function attachAddToCartEvents() {
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.onclick = (e) => {
      const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
      if (window.cartInstance) {
        window.cartInstance.addItem(id);
      }
    };
  });
}

// Inicialización global
document.addEventListener('DOMContentLoaded', () => {
  window.cartInstance = new CartManager();
});
