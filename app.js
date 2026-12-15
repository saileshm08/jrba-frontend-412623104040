// app.js – load products, render cards, search + category filter
// AI-assisted (Claude), checked by me

let products = [];
let activeCategory = "All";
let searchText = "";

const grid = document.getElementById("product-grid");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterBox = document.getElementById("filter-buttons");

async function loadProducts() {
  statusEl.textContent = "Loading products…";
  try {
    const response = await fetch("products.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    products = await response.json();
    statusEl.textContent = "";
    render();
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    countEl.textContent = "";
  }
}

function formatPrice(amount) {
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

function getVisibleProducts() {
  const query = searchText.trim().toLowerCase();
  return products.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

const PRODUCT_IMAGES = {
  P01: "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9W97AMZ1NYQFHD0YFV2H02Y/assets/29671607-cd83-4849-a8bf-085925480860.jpg",
  P02: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSigYxwk-3xaUVz3ITimF29u4Eb54GN1_eUVtl90LMHDg&s=10",
  P03: "https://www.healthyorganic.in/cdn/shop/products/dehusked-kodo-millet-500x500-removebg-preview_grande.png?v=1569850341",
  P04: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1P7q3acrIB1tewToK413Y-V9sd6ErGqyvWOuqz7QTgZvNRn0sBv-R6aPx&s=10",
  P05: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_Sxw3K_pWoFPu3M-cd09IFnAt7xzkXiiLnEVoKsQ-nw&s=10",
  P06: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCS_axbXAoLL2GO5ZwK7MEX2iKqKoGATWmG1QNijVcCQ&s=10",
  P07: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc2aO4R1orZGPisBsLbVJsiluNNOeCfUnFCwhOJFZubQ&s=10",
  P08: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdTbLB85A8s6vfmyVDtyvHQSnaYwv2ECiv3Lm5TFFdWA&s=10",
  P09: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQhuB5iTJEb3FBu0TKEzusdls8vQO1e3WxkF__Ohf3dQ&s=10",
  P10: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgclMQSqocJwhpxa6FuDXNqTuWNO7L_694JwzOGUvoyA&s=10",
};

function createCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const placeholderUrl = "https://placehold.co/300x200?text=" + encodeURIComponent(product.id);
  const img = document.createElement("img");
  img.src = PRODUCT_IMAGES[product.id] || placeholderUrl;
  img.alt = product.name;
  img.width = 300;
  img.height = 200;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = placeholderUrl;
  };
  const cat = document.createElement("p");
  cat.className = "cat";
  cat.textContent = product.category;

  const name = document.createElement("h3");
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatPrice(product.price);

  card.append(img, cat, name, price);

  if (!product.inStock) {
    const oos = document.createElement("p");
    oos.className = "oos";
    oos.textContent = "Out of stock";
    card.append(oos);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "add";
  button.textContent = "Add to cart";
  if (product.inStock) {
    button.addEventListener("click", () => addToCart(product)); // from js/cart.js
  } else {
    button.disabled = true;
  }
  card.append(button);

  return card;
}

function render() {
  const visible = getVisibleProducts();
  grid.replaceChildren();

  if (visible.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No products match your search.";
    grid.append(empty);
  } else {
    visible.forEach((p) => grid.append(createCard(p)));
  }

  countEl.textContent = "Showing " + visible.length + " of " + products.length + " products";
}

filterBox.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filterBox.querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b === button));
  });
  render();
});

searchInput.addEventListener("input", () => {
  searchText = searchInput.value;
  render();
});

loadProducts();