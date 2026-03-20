const products = [
  { id: 1, category: 'games', name: 'Alien Rift', price: 29.99, image: 'images/alien.webp', description: 'Sci-fi action adventure' },
  { id: 2, category: 'games', name: 'Speed Racer', price: 39.99, image: 'images/racing car.jpg', description: 'High octane racing game' },
  { id: 3, category: 'movies', name: 'Midnight Escape', price: 14.99, image: 'images/escape.webp', description: 'Thrilling blockbuster thriller' },
  { id: 4, category: 'movies', name: 'Lost Galaxy', price: 19.99, image: 'images/galaxy.webp', description: 'Epic space drama' },
];

const productsContainer = document.getElementById('productsContainer');
const noProductsMessage = document.getElementById('noProductsMessage');
const tabs = Array.from(document.querySelectorAll('.tab'));
const themeToggle = document.getElementById('themeToggle');
const tabIndicator = document.querySelector('.tab-indicator');
const cartCountElement = document.getElementById('cartCount');

let cartTotal = Number(localStorage.getItem('gmstore_cart_total')) || 0;

function updateCartCount() {
  cartCountElement.textContent = cartTotal;
  localStorage.setItem('gmstore_cart_total', cartTotal);
}

function renderProducts(category = 'all') {
  const filtered = category === 'all' ? products : products.filter(p => p.category === category);

  productsContainer.innerHTML = '';

  if (!filtered.length) {
    noProductsMessage.style.display = 'block';
    return;
  }

  noProductsMessage.style.display = 'none';

  filtered.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image" />
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <p class="product-description">${product.description}</p>
        <button class="btn" type="button" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;

    productsContainer.appendChild(card);
  });
}

function addToCart(productId) {
  const item = products.find(p => p.id === productId);
  if (item) {
    cartTotal += 1;
    updateCartCount();
    console.log(`Added to cart: ${item.name} ($${item.price.toFixed(2)})`);
    alert(`Added to cart: ${item.name}`);
  }
}

function setActiveTab(selectedTab) {
  tabs.forEach(tab => {
    const isActive = tab === selectedTab;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  const tabIndex = tabs.indexOf(selectedTab);
  if (tabIndex !== -1) {
    tabIndicator.style.transform = `translateX(${tabIndex * 100}%)`;
  }
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const category = tab.dataset.category;
    setActiveTab(tab);
    renderProducts(category);
  });
});

function applyTheme(theme) {
  document.body.classList.toggle('theme-light', theme === 'light');
  document.body.classList.toggle('theme-dark', theme === 'dark');
  themeToggle.textContent = theme === 'light' ? 'Dark Mode' : 'Light Mode';
  localStorage.setItem('gmstore_theme', theme);
}

themeToggle.addEventListener('click', () => {
  const current = localStorage.getItem('gmstore_theme') || 'dark';
  const nextTheme = current === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

const savedTheme = localStorage.getItem('gmstore_theme') || 'dark';
applyTheme(savedTheme);
updateCartCount();

setActiveTab(tabs[0]);
renderProducts('all');