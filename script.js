const productsEl = document.getElementById("products");
const cartEl = document.getElementById("cart");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const totalEl = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || {};
let activeProducts = PRODUCTS;

function renderProducts(list) {
  productsEl.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product fade-in";
    card.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id}, this)">Add</button>
    `;
    productsEl.appendChild(card);
  });
}

function addToCart(id, btn) {
  cart[id] = (cart[id] || 0) + 1;
  btn.classList.add("added");
  setTimeout(() => btn.classList.remove("added"), 300);
  updateCart();
}

function updateCart() {
  cartItemsEl.innerHTML = "";
  let total = 0, count = 0;

  for (let id in cart) {
    const p = PRODUCTS.find(x => x.id == id);
    total += p.price * cart[id];
    count += cart[id];

    cartItemsEl.innerHTML += `
      <div class="cart-item">
        <span>${p.name}</span>
        <div class="qty">
          <button onclick="change(${id},-1)">−</button>
          ${cart[id]}
          <button onclick="change(${id},1)">+</button>
        </div>
      </div>
    `;
  }

  totalEl.innerText = total;
  cartCountEl.innerText = count;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function change(id, delta) {
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  updateCart();
}

function toggleCart() {
  cartEl.classList.toggle("show");
}

document.getElementById("cartBtn").onclick = toggleCart;

document.getElementById("search").addEventListener("input", e => {
  const v = e.target.value.toLowerCase();
  renderProducts(activeProducts.filter(p => p.name.toLowerCase().includes(v)));
});

function filter(cat) {
  activeProducts = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  renderProducts(activeProducts);
}

renderProducts(PRODUCTS);
updateCart();

function showSkeletons() {
  productsEl.innerHTML = "";
  for (let i = 0; i < 6; i++) {
    const skel = document.createElement("div");
    skel.className = "product skeleton skeleton-card";
    productsEl.appendChild(skel);
  }
}

/* Initial load */
showSkeletons();

setTimeout(() => {
  renderProducts(PRODUCTS);
}, 1200);
