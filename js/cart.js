/* =========================================================
   CART / WISHLIST / THEME  (shared on every page)
   ========================================================= */
const CART_KEY = "techstore_cart";
const WISH_KEY = "techstore_wishlist";
const THEME_KEY = "techstore_theme";

function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadge(); }
function getWishlist(){ return JSON.parse(localStorage.getItem(WISH_KEY) || "[]"); }
function saveWishlist(list){ localStorage.setItem(WISH_KEY, JSON.stringify(list)); }

function addToCart(productId, qty = 1){
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing){ existing.qty += qty; }
  else { cart.push({ id: productId, qty }); }
  saveCart(cart);
}

function removeFromCart(productId){
  saveCart(getCart().filter(i => i.id !== productId));
}

function updateCartQty(productId, qty){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item){
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function cartCount(){
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function updateCartBadge(){
  document.querySelectorAll(".js-cart-count").forEach(el => {
    const count = cartCount();
    el.textContent = count;
    el.classList.toggle("d-none", count === 0);
  });
}

function toggleWishlist(productId){
  let list = getWishlist();
  if (list.includes(productId)){
    list = list.filter(id => id !== productId);
  } else {
    list.push(productId);
  }
  saveWishlist(list);
  return list.includes(productId);
}

/* ---------------- Theme (dark / light) ---------------- */
function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  document.querySelectorAll(".js-theme-icon").forEach(icon => {
    icon.className = theme === "dark" ? "fa-solid fa-sun js-theme-icon" : "fa-solid fa-moon js-theme-icon";
  });
}

(function initTheme(){
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
})();

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  document.querySelectorAll(".js-theme-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  });

  // Reflect logged-in user in navbar, if the placeholder exists
  const userSlot = document.getElementById("navUserSlot");
  if (userSlot && typeof getCurrentUser === "function"){
    const user = getCurrentUser();
    if (user){
      userSlot.innerHTML = `<span class="nav-link">Hi, ${user.name.split(" ")[0]}</span>`;
    }
  }
});
