# jrba-frontend-412623104040

Creating a web page for Thendral Organics shop.

## Project Summary

A static, mobile-first e-commerce storefront built with vanilla **HTML, CSS, and JavaScript** for **Thendral Organics**, showcasing organic millets, cold-pressed oils, spices, and snacks.

### Key Features
- **Dynamic Product Catalog:** Loads 10 products from `products.json` via `fetch()` and renders product cards with INR (`₹`) pricing and image placeholder fallbacks.
- **Filtering & Search:** Filter products by category (`All`, `Millets`, `Oils`, `Spices`, `Snacks`) and search by product name in real time.
- **Stock Handling:** Marks unavailable items as out of stock and disables their **Add to cart** button.
- **Shopping Cart:** Adds in-stock items, updates total item count and INR total in the header cart pill, and persists cart state in `localStorage`.
- **Responsive & Accessible UI:** Mobile-first CSS Grid (`1` column on mobile, `2` at `600px`, `4` at `1024px`), skip-to-products link, ARIA live regions, and keyboard focus styles.

### Project Files
- `index.html` — Semantic page structure, navigation, filter/search toolbar, product grid, and footer.
- `style.css` — Mobile-first responsive styling with CSS custom properties and `Manrope` typography.
- `products.json` — Product dataset (`id`, `name`, `category`, `price`, `inStock`).
- `app.js` — Product fetching, card rendering, category/search filtering, and placeholder image fallback.
- `cart.js` — Cart state management, `localStorage` persistence, and header cart UI updates.

### Running Locally
Serve the project folder over a local HTTP server (for example, VS Code Live Server or `python -m http.server`) so `fetch("products.json")` works without `file://` CORS restrictions.

## Author Details
- **GitHub / Username:** `saileshm08`
- **Email:** `msailesh08@gmail.com`
- **Roll / Repo ID:** `412623104040`
- **Repository:** https://github.com/saileshm08/jrba-frontend-412623104040.git
