// 1. PRODUCT DATA
// In a real store, this information would usually come from a database/API.
const products = [
  {
    id: 1,
    name: "Everyday Runner",
    category: "Shoes",
    price: 68,
    tag: "BESTSELLER",
    description: "Lightweight comfort for the everyday.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    name: "Minimal Watch",
    category: "Accessories",
    price: 89,
    tag: "TIMELESS",
    description: "A clean look that goes with everything.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    name: "Studio Headphones",
    category: "Tech",
    price: 120,
    tag: "EDITOR'S PICK",
    description: "Find your focus, wherever you are.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    name: "Everyday Camera",
    category: "Tech",
    price: 249,
    tag: "NEW ARRIVAL",
    description: "Keep the moments worth remembering.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    name: "City Backpack",
    category: "Bags",
    price: 74,
    tag: "MADE TO MOVE",
    description: "Your daily carry, thoughtfully designed.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    name: "Street Low-Top",
    category: "Shoes",
    price: 82,
    tag: "JUST IN",
    description: "An easy classic for off-duty days.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7,
    name: "Pocket Speaker",
    category: "Tech",
    price: 59,
    tag: "GOOD SOUND",
    description: "Small size. Bring-your-own soundtrack.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 8,
    name: "Daily Wallet",
    category: "Accessories",
    price: 35,
    tag: "EVERYDAY",
    description: "A simple home for the essentials.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85"
  }
];

// 2. APP STATE
let selectedCategory = "All";
let searchText = "";
let sortOption = "featured";
let cart = loadCart();
let toastTimer;

// 3. SELECT HTML ELEMENTS
const productGrid = document.querySelector("#product-grid");
const resultsCount = document.querySelector("#results-count");
const searchInput = document.querySelector("#search-input");
const categoryList = document.querySelector("#category-list");
const sortSelect = document.querySelector("#sort-select");
const cartCount = document.querySelector("#cart-count");
const cartDrawer = document.querySelector("#cart-drawer");
const cartOverlay = document.querySelector("#cart-overlay");
const cartItemsContainer = document.querySelector("#cart-items");
const cartSubtotal = document.querySelector("#cart-subtotal");
const drawerItemCount = document.querySelector("#drawer-item-count");
const toast = document.querySelector("#toast");

// 4. HELPER FUNCTIONS
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
}

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("nova-cart"));
    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    console.warn("Could not read the saved cart:", error);
    return [];
  }
}

function saveCart() {
  localStorage.setItem("nova-cart", JSON.stringify(cart));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// 5. DISPLAY PRODUCTS
function getVisibleProducts() {
  let visibleProducts = [...products];

  // Filter by the category selected by the customer.
  if (selectedCategory !== "All") {
    visibleProducts = visibleProducts.filter((product) => {
      return product.category === selectedCategory;
    });
  }

  // Search in product name, category, and description.
  if (searchText.trim() !== "") {
    const query = searchText.toLowerCase().trim();
    visibleProducts = visibleProducts.filter((product) => {
      return `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(query);
    });
  }

  // Sort a copied array so the original product data stays unchanged.
  if (sortOption === "low-high") {
    visibleProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "high-low") {
    visibleProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "name") {
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  return visibleProducts;
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  resultsCount.textContent = `Showing ${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"}`;

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-results">
        <strong>No products found.</strong>
        Try another search or choose a different category.
      </div>
    `;
    return;
  }

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-tag">${product.tag}</span>
        <button class="add-button" type="button" data-add-to-cart="${product.id}" aria-label="Add ${product.name} to cart">+</button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <div class="product-name-row">
          <h3 class="product-name">${product.name}</h3>
          <span class="product-price">${formatPrice(product.price)}</span>
        </div>
        <p class="product-description">${product.description}</p>
      </div>
    </article>
  `).join("");
}

// 6. SHOPPING CART LOGIC
function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  updateCart();
  const product = products.find((item) => item.id === productId);
  showToast(`${product.name} added to your cart`);
}

function changeQuantity(productId, change) {
  const cartItem = cart.find((item) => item.id === productId);
  if (!cartItem) return;

  cartItem.quantity += change;

  if (cartItem.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
  showToast("Item removed from your cart");
}

function getCartDetails() {
  return cart.map((cartItem) => {
    const product = products.find((item) => item.id === cartItem.id);
    return product ? { ...product, quantity: cartItem.quantity } : null;
  }).filter(Boolean);
}

function renderCart() {
  const cartDetails = getCartDetails();
  const totalQuantity = cartDetails.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartDetails.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalQuantity;
  drawerItemCount.textContent = `(${totalQuantity})`;
  cartSubtotal.textContent = formatPrice(subtotal);

  if (cartDetails.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <span>♡</span>
        <strong>Your cart is taking a little break.</strong>
        <p>Add something you love and it will show up here.</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cartDetails.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-details">
        <strong>${item.name}</strong>
        <small>${formatPrice(item.price)} each</small>
        <div class="quantity-control" aria-label="Quantity controls for ${item.name}">
          <button type="button" data-quantity-change="-1" data-product-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-quantity-change="1" data-product-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-end">
        <strong>${formatPrice(item.price * item.quantity)}</strong>
        <button class="remove-button" type="button" data-remove-item="${item.id}">Remove</button>
      </div>
    </article>
  `).join("");
}

function updateCart() {
  saveCart();
  renderCart();
}

// 7. OPEN AND CLOSE THE CART DRAWER
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// 8. EVENT LISTENERS
searchInput.addEventListener("input", (event) => {
  searchText = event.target.value;
  renderProducts();
});

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;
  categoryList.querySelectorAll(".category-button").forEach((categoryButton) => {
    categoryButton.classList.toggle("active", categoryButton === button);
  });
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  sortOption = event.target.value;
  renderProducts();
});

// Event delegation: one listener handles all Add buttons in the product grid.
productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-to-cart]");
  if (!button) return;
  addToCart(Number(button.dataset.addToCart));
});

// Event delegation also handles quantity and Remove buttons in the cart.
cartItemsContainer.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity-change]");
  const removeButton = event.target.closest("[data-remove-item]");

  if (quantityButton) {
    changeQuantity(
      Number(quantityButton.dataset.productId),
      Number(quantityButton.dataset.quantityChange)
    );
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.removeItem));
  }
});

document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }

  // This is only a frontend demo. A real checkout needs a secure backend and payment provider.
  showToast("Demo only — checkout is not connected yet.");
});

// 9. INITIALIZE THE APP
function initializeApp() {
  document.querySelector("#current-year").textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
}

initializeApp();
