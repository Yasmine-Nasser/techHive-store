/* =========================================================
   HOMEPAGE LOGIC
   ========================================================= */

/* ---------------- Render product cards ---------------- */
function starHtml(rating){
  const full = Math.round(rating);
  let html = "";
  for (let i = 1; i <= 5; i++){
    html += `<i class="fa-solid fa-star${i <= full ? "" : " opacity-25"}"></i>`;
  }
  return html;
}

function renderProducts(list){
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const wishlist = getWishlist();

  if (list.length === 0){
    grid.innerHTML = `<div class="col-12 text-center text-muted-custom py-5">No products found in this category.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="product-card" data-id="${p.id}" onclick="goToProduct(event, ${p.id})">
        <div class="img-wrap">
          <img src="${p.img}" alt="${p.name}">
          <button class="fav-btn ${wishlist.includes(p.id) ? "active" : ""}" onclick="event.stopPropagation(); handleFav(this, ${p.id})" aria-label="Add to favourite">
            <i class="fa-solid fa-heart"></i>
          </button>
        </div>
        <div class="card-body">
          <div class="brand-tag">${p.brand}</div>
          <h3 class="h6 mb-1">${p.name}</h3>
          <div class="stars mb-2">${starHtml(p.rating)} <span class="text-muted-custom">(${p.rating})</span></div>
          <div class="price-row mb-3">
            <span class="price">${p.price.toLocaleString()} EGP</span>
            <span class="old-price">${p.oldPrice.toLocaleString()} EGP</span>
          </div>
          <button class="btn btn-accent w-100" onclick="event.stopPropagation(); handleAddToCart(${p.id})">
            <i class="fa-solid fa-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function handleFav(btn, id){
  const active = toggleWishlist(id);
  btn.classList.toggle("active", active);
}

function handleAddToCart(id){
  addToCart(id, 1);
  const toastEl = document.getElementById("cartToast");
  if (toastEl){
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }
}

function goToProduct(e, id){
  window.location.href = `product.html?id=${id}`;
}

/* ---------------- Category filtering ---------------- */
function filterProducts(category){
  document.querySelectorAll(".cat-filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  renderProducts(filtered);
}

function filterAndScroll(category){
  filterProducts(category);
  document.getElementById("categories").scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("productsGrid")){
    renderProducts(PRODUCTS);
  }
  document.querySelectorAll(".cat-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => filterProducts(btn.dataset.category));
  });

  // Handle ?cat= param coming from navbar dropdown links on other pages
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("cat");
  if (cat){
    filterAndScroll(cat);
  }
});
