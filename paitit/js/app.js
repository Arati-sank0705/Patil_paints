// ==========================================
// PAITIT - Shared App Logic (Cart + Nav)
// ==========================================

// Cart Management
const Cart = {
  KEY: 'paitit_cart',

  getItems() {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
  },

  add(productId) {
    const items = this.getItems();
    const existing = items.find(i => i.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({ id: productId, qty: 1 });
    }
    this.save(items);
    this.renderSidebar();
    showToast('Product added to cart!');
  },

  remove(productId) {
    let items = this.getItems().filter(i => i.id !== productId);
    this.save(items);
    this.renderSidebar();
    showToast('Product removed from cart', 'danger');
  },

  updateQty(productId, delta) {
    let items = this.getItems();
    const item = items.find(i => i.id === productId);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) items = items.filter(i => i.id !== productId);
    }
    this.save(items);
    this.renderSidebar();
  },

  getTotal() {
    const items = this.getItems();
    return items.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  },

  getCount() {
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  renderSidebar() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!container) return;

    const items = this.getItems();
    if (items.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="fas fa-shopping-cart" style="font-size:3rem;color:var(--gray);margin-bottom:15px;display:block;"></i>
          <p style="color:var(--gray);">Your cart is empty</p>
          <a href="products.html" class="btn-primary-custom" style="font-size:0.85rem;padding:10px 24px;">Browse Products</a>
        </div>`;
      if (totalEl) totalEl.textContent = '₹0';
      return;
    }

    container.innerHTML = items.map(item => {
      const p = products.find(pr => pr.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <div class="cart-item-color" style="background:${p.color};"></div>
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">₹${p.price.toLocaleString()} × ${item.qty}</div>
            <div class="d-flex align-items-center gap-2 mt-1">
              <button class="btn btn-sm btn-outline-light py-0 px-2" onclick="Cart.updateQty(${p.id},-1)">−</button>
              <span>${item.qty}</span>
              <button class="btn btn-sm btn-outline-light py-0 px-2" onclick="Cart.updateQty(${p.id},1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="Cart.remove(${p.id})"><i class="fas fa-trash-alt"></i></button>
        </div>`;
    }).join('');

    if (totalEl) totalEl.textContent = '₹' + this.getTotal().toLocaleString();
  }
};

// Cart Sidebar Toggle
function toggleCart() {
  document.getElementById('cartOverlay')?.classList.toggle('active');
  document.getElementById('cartSidebar')?.classList.toggle('active');
  Cart.renderSidebar();
}

// Toast Notification
function showToast(message, type = 'success') {
  const container = document.querySelector('.toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.style.borderColor = type === 'success' ? 'var(--success)' : 'var(--danger)';
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'times-circle'}" style="color:var(--${type});font-size:1.2rem;"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2500);
}

function createToastContainer() {
  const c = document.createElement('div');
  c.className = 'toast-container';
  document.body.appendChild(c);
  return c;
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar-custom');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Set active nav link
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-custom .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
  Cart.updateBadge();

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animate-fadeInUp');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
});

// Generate star rating HTML
function getStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
    else if (i - rating < 1) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

// Product card HTML generator
function createProductCard(p) {
  return `
    <div class="col-lg-4 col-md-6 mb-4 product-item" data-category="${p.category}" data-price="${p.price}" data-color="${p.colorName.toLowerCase()}" data-name="${p.name.toLowerCase()}">
      <div class="product-card h-100">
        <div class="product-color-preview" style="background:linear-gradient(135deg, ${p.color}, ${adjustColor(p.color, -30)});">
          <div class="paint-can" style="background:${p.color};"></div>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category} • ${p.finish}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.description}</div>
          <div class="product-rating">${getStars(p.rating)} <span style="color:var(--gray);margin-left:5px;">(${p.reviews})</span></div>
          <div class="product-meta">
            <div class="product-price">₹${p.price.toLocaleString()} <span class="original">₹${p.originalPrice.toLocaleString()}</span></div>
            <span style="color:var(--gray);font-size:0.8rem;">${p.size}</span>
          </div>
          <button class="add-cart-btn" onclick="Cart.add(${p.id})"><i class="fas fa-cart-plus me-2"></i>Add to Cart</button>
        </div>
      </div>
    </div>`;
}

// Darken/lighten hex color
function adjustColor(hex, amount) {
  hex = hex.replace('#', '');
  let r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
  let g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
  let b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}
