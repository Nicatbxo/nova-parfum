const COMMISSION_RATE = 2;
const MIN_WITHDRAWAL = 10;

let catalogData = [];
let cartItems = [];
let ordersHistory = JSON.parse(localStorage.getItem("nova_orders_v2") || "[]");
let selectedCategory = "Hamısı";
let searchTerm = "";
let partnerProfile = JSON.parse(localStorage.getItem("nova_partner_v2") || "null");

const catalogSection = document.getElementById("catalogSection");
const toggleCatalogBtn = document.getElementById("toggleCatalogBtn");
const hideCatalogBtn = document.getElementById("hideCatalogBtn");
const catalogCount = document.getElementById("catalogCount");
const catalogGrid = document.getElementById("catalogGrid");
const searchInput = document.getElementById("searchInput");
const categoryChips = document.querySelectorAll(".chip");

const scrollPartnerBtn = document.getElementById("scrollPartnerBtn");
const partnerSection = document.getElementById("partnerSection");
const partnerNameInput = document.getElementById("partnerNameInput");
const partnerCodeInput = document.getElementById("partnerCodeInput");
const savePartnerBtn = document.getElementById("savePartnerBtn");
const partnerActiveInfo = document.getElementById("partnerActiveInfo");

const cartDrawer = document.getElementById("cartDrawer");
const openOrderDrawerBtn = document.getElementById("openOrderDrawerBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartBadge = document.getElementById("cartBadge");
const cartItemsWrap = document.getElementById("cartItemsWrap");
const calcQty = document.getElementById("calcQty");
const calcCommission = document.getElementById("calcCommission");
const calcTotal = document.getElementById("calcTotal");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutStatus = document.getElementById("checkoutStatus");
const ordersList = document.getElementById("ordersList");
const clearOrdersBtn = document.getElementById("clearOrdersBtn");

async function initCatalog() {
  const response = await fetch("./data/perfumes.json");
  catalogData = await response.json();
  catalogCount.textContent = catalogData.length;
  renderCatalogCards();
}

function renderCatalogCards() {
  const filtered = catalogData.filter((item) => {
    const byCat = selectedCategory === "Hamısı" || item.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const bySearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q) ||
      item.occasion.toLowerCase().includes(q);
    return byCat && bySearch;
  });

  if (!filtered.length) {
    catalogGrid.innerHTML = `<p class="subtext">Uyğun ətir tapılmadı.</p>`;
    return;
  }

  catalogGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="p-card">
        <div>
          <div class="p-cat">${p.category}</div>
          <div class="p-name">${p.name}</div>
          <div class="p-brand">${p.brand} • ${p.volume}</div>
          <div class="p-detail"><strong>Notlar:</strong> ${p.notes}</div>
          <div class="p-detail"><strong>Tərkib:</strong> ${p.concentration}</div>
          <div class="p-detail"><strong>Qalıcılıq:</strong> ${p.longevity}</div>
          <div class="p-detail"><strong>İstifadə:</strong> ${p.occasion}</div>
        </div>
        <div class="p-foot">
          <span class="p-price">${p.price} AZN</span>
          <button class="btn btn-gold btn-sm" type="button" onclick="addPerfumeToCart(${p.id})">Səbətə əlavə et</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addPerfumeToCart(id) {
  const existing = cartItems.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const found = catalogData.find((p) => p.id === id);
    if (!found) return;
    cartItems.push({ ...found, qty: 1 });
  }
  refreshCart();
}

function updateItemQty(id, diff) {
  const idx = cartItems.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cartItems[idx].qty += diff;
  if (cartItems[idx].qty <= 0) {
    cartItems.splice(idx, 1);
  }
  refreshCart();
}

function refreshCart() {
  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
  const totalComm = totalQty * COMMISSION_RATE;

  cartBadge.textContent = totalQty;
  calcQty.textContent = `${totalQty} ədəd`;
  calcCommission.textContent = `${totalComm} AZN`;
  calcTotal.textContent = `${totalAmount} AZN`;

  if (!cartItems.length) {
    cartItemsWrap.innerHTML = `<p class="subtext">Səbət boşdur. Kataloqdan ətir əlavə et.</p>`;
    return;
  }

  cartItemsWrap.innerHTML = cartItems
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <div class="subtext">${item.volume} • ${item.price} AZN • Komissiya: ${item.qty * COMMISSION_RATE} AZN</div>
        </div>
        <div class="qty-box">
          <button class="qty-btn" type="button" onclick="updateItemQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" onclick="updateItemQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderPartnerStatus() {
  if (partnerProfile && partnerProfile.code) {
    partnerNameInput.value = partnerProfile.name || "";
    partnerCodeInput.value = partnerProfile.code || "";
    partnerActiveInfo.textContent = `Aktiv tərəfdaş: ${partnerProfile.name || "Tərəfdaş"} | Kod: ${partnerProfile.code} | Komissiya: ${COMMISSION_RATE} AZN / məhsul (min. çıxarış: ${MIN_WITHDRAWAL} AZN)`;
  } else {
    partnerActiveInfo.textContent = "Tərəfdaş kodu hələ təyin edilməyib.";
  }
}

function renderOrdersHistory() {
  if (!ordersHistory.length) {
    ordersList.innerHTML = `<p class="subtext">Hələ sifariş qeydi yoxdur.</p>`;
    return;
  }

  ordersList.innerHTML = ordersHistory
    .map(
      (ord) => `
      <div class="order-row">
        <div>
          <strong>${ord.buyerName}</strong> (${ord.buyerLocation}) — ${ord.itemsSummary}
        </div>
        <div>
          <strong>${ord.totalAmount} AZN</strong> • Tərəfdaş payı: <strong>${ord.commission} AZN</strong>
          ${ord.partnerCode ? ` • Kod: ${ord.partnerCode}` : ""}
        </div>
      </div>
    `
    )
    .join("");
}

toggleCatalogBtn.addEventListener("click", () => {
  const willOpen = catalogSection.classList.contains("hidden");
  catalogSection.classList.toggle("hidden", !willOpen);
  if (willOpen) {
    catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

hideCatalogBtn.addEventListener("click", () => {
  catalogSection.classList.add("hidden");
});

scrollPartnerBtn.addEventListener("click", () => {
  partnerSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

savePartnerBtn.addEventListener("click", () => {
  const code = partnerCodeInput.value.trim();
  const name = partnerNameInput.value.trim();
  if (!code) {
    partnerActiveInfo.textContent = "Zəhmət olmasa tərəfdaş kodu daxil et.";
    return;
  }
  partnerProfile = { name, code };
  localStorage.setItem("nova_partner_v2", JSON.stringify(partnerProfile));
  renderPartnerStatus();
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCatalogCards();
});

categoryChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    categoryChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    selectedCategory = chip.dataset.cat;
    renderCatalogCards();
  });
});

function setDrawerOpen(open) {
  cartDrawer.classList.toggle("hidden", !open);
}

openOrderDrawerBtn.addEventListener("click", () => setDrawerOpen(true));
closeDrawerBtn.addEventListener("click", () => setDrawerOpen(false));
drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cartItems.length) {
    checkoutStatus.textContent = "Səbət boşdur, əvvəlcə məhsul seç.";
    return;
  }

  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
  const commission = totalQty * COMMISSION_RATE;
  const buyerName = document.getElementById("buyerName").value.trim();
  const buyerLocation = document.getElementById("buyerLocation").value.trim();
  const itemsSummary = cartItems.map((i) => `${i.name} (${i.qty}x)`).join(", ");

  const newOrder = {
    id: Date.now(),
    buyerName,
    buyerLocation,
    itemsSummary,
    totalAmount,
    commission,
    partnerCode: partnerProfile ? partnerProfile.code : ""
  };

  ordersHistory.unshift(newOrder);
  localStorage.setItem("nova_orders_v2", JSON.stringify(ordersHistory));
  renderOrdersHistory();

  checkoutStatus.textContent = `Sifariş qeydə alındı! Cəmi: ${totalAmount} AZN, Tərəfdaş payı: ${commission} AZN.`;
  cartItems = [];
  refreshCart();
  checkoutForm.reset();
});

clearOrdersBtn.addEventListener("click", () => {
  ordersHistory = [];
  localStorage.removeItem("nova_orders_v2");
  renderOrdersHistory();
});

renderPartnerStatus();
renderOrdersHistory();
refreshCart();
initCatalog();
