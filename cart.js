// cart.js – manage shopping cart state and header cart pill

const CART_STORAGE_KEY = "thendral_organics_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors (e.g. private browsing / restricted context)
  }
}

function formatCartTotal(amount) {
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

let cart = loadCart();

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");
  if (!countEl || !totalEl) return;

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = String(totalCount);
  totalEl.textContent = formatCartTotal(totalAmount);
}

function addToCart(product) {
  if (!product || !product.inStock) return;

  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      qty: 1,
    });
  }

  saveCart(cart);
  updateCartUI();
}

updateCartUI();
