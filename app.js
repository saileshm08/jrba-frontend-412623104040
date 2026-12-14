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

function createCard(product) {
  const img = document.createElement("img");
  img.src = "images/" + product.id + ".jpg";
  img.alt = product.name;
  img.width = 300;
  img.height = 200;
// if the photo is missing, fall back to the required placeholder
  img.onerror = () => {
  img.onerror = null; // stops an endless loop if the placeholder also fails
  img.src = "https://placehold.co/300x200?text=" + product.id;
  };
  img.loading = "lazy";
  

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