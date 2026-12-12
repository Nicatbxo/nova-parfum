const COMMISSION_PER_UNIT = 2;
const MIN_WITHDRAWAL_AZN = 10;

const PERFUME_CATALOG = [
  { id: 1, name: "9PM Rebel", brand: "Afnan", category: "Şirin / Axşam", price: 28, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Alma, darçın, vanil, kəhrəba", occasion: "Axşam görüşləri və gəzintilər", longevity: "8–12 saat" },
  { id: 2, name: "9PM", brand: "Afnan", category: "Şirin / Axşam", price: 26, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Alma, lavanda, vanil, tonka lobyası", occasion: "Gecə və axşam saatları", longevity: "7–10 saat" },
  { id: 3, name: "Khamrah", brand: "Lattafa", category: "Şərq / Ədviyyatlı", price: 29, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Xurma, darçın, pralin, vanil", occasion: "Payız-qış, xüsusi axşamlar", longevity: "10+ saat" },
  { id: 4, name: "Sauvage Elixir", brand: "Dior Style", category: "Oduncaqlı / Ədviyyatlı", price: 32, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Hil, darçın, lavanda, səndəl ağacı", occasion: "İş mühiti, rəsmi və axşam görüşləri", longevity: "10–12 saat" },
  { id: 5, name: "Bleu Intense", brand: "Chanel Style", category: "Təravətli / Oduncaqlı", price: 27, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Qreypfrut, nanə, sidr, vetiver", occasion: "Gündəlik, ofis və aktiv günlər", longevity: "6–8 saat" },
  { id: 6, name: "Baccarat Rouge 540", brand: "MFK Style", category: "Şirin / Axşam", price: 34, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Zəfəran, kəhrəba ağacı, küknar qətranı", occasion: "Xüsusi dəvətlər və axşamlar", longevity: "10+ saat" },
  { id: 7, name: "Aventus", brand: "Creed Style", category: "Təravətli / Oduncaqlı", price: 30, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Ananas, berqamot, ağcaqayın tüstüsü, müşk", occasion: "Gündəlik, biznes və səfərlər", longevity: "7–9 saat" },
  { id: 8, name: "Oud for Greatness", brand: "Initio Style", category: "Şərq / Ədviyyatlı", price: 33, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Ud ağacı, zəfəran, lavanda, müşk", occasion: "Axşam və xüsusi tədbirlər", longevity: "10+ saat" },
  { id: 9, name: "Stronger With You Intensely", brand: "Armani Style", category: "Şirin / Axşam", price: 29, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Çəhrayı istiot, adaçayı, vanil, kəhrəba", occasion: "Axşam və sərin havalar", longevity: "8–10 saat" },
  { id: 10, name: "Eros Flame", brand: "Versace Style", category: "Oduncaqlı / Ədviyyatlı", price: 27, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Mandarin, qara istiot, rozmarin, vanil", occasion: "Gündüz və axşam keçidləri", longevity: "7–9 saat" },
  { id: 11, name: "Acqua di Giò Profumo", brand: "Armani Style", category: "Təravətli / Oduncaqlı", price: 28, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Berqamot, dəniz notları, buxur, paçuli", occasion: "Gündəlik, təmiz və dərin aura", longevity: "7–9 saat" },
  { id: 12, name: "Ombré Leather", brand: "Tom Ford Style", category: "Şərq / Ədviyyatlı", price: 32, volume: "50 ml", concentration: "50% ətir yağı + 50% ətir suyu", notes: "Hil, qara dəri, yasəmən, kəhrəba", occasion: "Axşam, payız-qış, xarakterli stil", longevity: "9–11 saat" }
];

let cart = [];
let orders = JSON.parse(localStorage.getItem("nova_parfum_orders_v3") || "[]");
let activeCategory = "Hamısı";
let searchQuery = "";
let partner = JSON.parse(localStorage.getItem("nova_parfum_partner_v3") || "null");

const catalogSection = document.getElementById("catalogSection");
const toggleCatalogBtn = document.getElementById("toggleCatalogBtn");
const closeCatalogBtn = document.getElementById("closeCatalogBtn");
const catalogCount = document.getElementById("catalogCount");
const perfumeCardsGrid = document.getElementById("perfumeCardsGrid");
const searchInput = document.getElementById("searchInput");
const categoryChips = document.querySelectorAll(".chip");

const jumpPartnerBtn = document.getElementById("jumpPartnerBtn");
const partnerSection = document.getElementById("partnerSection");
const partnerNameInput = document.getElementById("partnerNameInput");
const partnerCodeInput = document.getElementById("partnerCodeInput");
const savePartnerBtn = document.getElementById("savePartnerBtn");
const partnerStatus = document.getElementById("partnerStatus");

const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartCount = document.getElementById("cartCount");
const cartList = document.getElementById("cartList");
const drawerQty = document.getElementById("drawerQty");
const drawerCommission = document.getElementById("drawerCommission");
const drawerTotal = document.getElementById("drawerTotal");
const orderCheckoutForm = document.getElementById("orderCheckoutForm");
const orderStatusText = document.getElementById("orderStatusText");

const ordersContainer = document.getElementById("ordersContainer");
const totalSalesAmount = document.getElementById("totalSalesAmount");
const totalCommissionAmount = document.getElementById("totalCommissionAmount");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

function renderCatalog() {
  catalogCount.textContent = PERFUME_CATALOG.length;

  const filtered = PERFUME_CATALOG.filter((item) => {
    const catMatch = activeCategory === "Hamısı" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const searchMatch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q) ||
      item.occasion.toLowerCase().includes(q);
    return catMatch && searchMatch;
  });

  if (!filtered.length) {
    perfumeCardsGrid.innerHTML = `<p class="muted">Axtarışa uyğun ətir tapılmadı.</p>`;
    return;
  }

  perfumeCardsGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="perfume-card">
        <div>
          <div class="p-cat">${p.category}</div>
          <div class="p-name">${p.name}</div>
          <div class="p-brand">${p.brand} • ${p.volume}</div>
          <div class="p-line"><strong>Notlar:</strong> ${p.notes}</div>
          <div class="p-line"><strong>Tərkib:</strong> ${p.concentration}</div>
          <div class="p-line"><strong>Qalıcılıq:</strong> ${p.longevity}</div>
          <div class="p-line"><strong>İstifadə:</strong> ${p.occasion}</div>
        </div>
        <div class="p-foot">
          <span class="p-price">${p.price} AZN</span>
          <button class="btn btn-gold btn-sm" type="button" onclick="addToCart(${p.id})">Səbətə at</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = PERFUME_CATALOG.find((item) => item.id === id);
    if (!product) return;
    cart.push({ ...product, qty: 1 });
  }
  updateCartView();
}

function changeItemQty(id, delta) {
  const index = cart.findIndex((item) => item.id === id);
  if (index === -1) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartView();
}

function updateCartView() {
  const qty = cart.reduce((acc, item) => acc + item.qty, 0);
  const amount = cart.reduce((acc, item) => acc + item.qty * item.price, 0);
  const commission = qty * COMMISSION_PER_UNIT;

  cartCount.textContent = qty;
  drawerQty.textContent = `${qty} ədəd`;
  drawerCommission.textContent = `${commission} AZN`;
  drawerTotal.textContent = `${amount} AZN`;

  if (!cart.length) {
    cartList.innerHTML = `<p class="muted">Səbət boşdur. Ətir kataloqundan məhsul əlavə edin.</p>`;
    return;
  }

  cartList.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div class="muted">${item.volume} • ${item.price} AZN • Komissiya: ${item.qty * COMMISSION_PER_UNIT} AZN</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" onclick="changeItemQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" onclick="changeItemQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderPartnerView() {
  if (partner && partner.code) {
    partnerNameInput.value = partner.name || "";
    partnerCodeInput.value = partner.code || "";
    partnerStatus.textContent = `Aktiv tərəfdaş: ${partner.name || "Tərəfdaş"} | Kod: ${partner.code} | Komissiya: ${COMMISSION_PER_UNIT} AZN / məhsul (min. çıxarış: ${MIN_WITHDRAWAL_AZN} AZN)`;
  } else {
    partnerStatus.textContent = "Tərəfdaş kodu hələ aktiv edilməyib.";
  }
}

function renderOrdersView() {
  const salesSum = orders.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const commSum = orders.reduce((acc, o) => acc + Number(o.commission || 0), 0);

  totalSalesAmount.textContent = `${salesSum} AZN`;
  totalCommissionAmount.textContent = `${commSum} AZN`;

  if (!orders.length) {
    ordersContainer.innerHTML = `<p class="muted">Hələ qeydə alınmış sifariş yoxdur.</p>`;
    return;
  }

  ordersContainer.innerHTML = orders
    .map(
      (ord) => `
      <div class="order-card">
        <div>
          <strong>${ord.customer}</strong> (${ord.address}) — ${ord.summary}
        </div>
        <div>
          <strong>${ord.total} AZN</strong> • Tərəfdaş payı: <strong>${ord.commission} AZN</strong>
          ${ord.partnerCode ? ` • Kod: ${ord.partnerCode}` : ""}
        </div>
      </div>
    `
    )
    .join("");
}

toggleCatalogBtn.addEventListener("click", () => {
  const shouldOpen = catalogSection.classList.contains("hidden");
  catalogSection.classList.toggle("hidden", !shouldOpen);
  if (shouldOpen) {
    catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

closeCatalogBtn.addEventListener("click", () => {
  catalogSection.classList.add("hidden");
});

jumpPartnerBtn.addEventListener("click", () => {
  partnerSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

savePartnerBtn.addEventListener("click", () => {
  const code = partnerCodeInput.value.trim();
  const name = partnerNameInput.value.trim();
  if (!code) {
    partnerStatus.textContent = "Zəhmət olmasa tərəfdaş kodu daxil edin.";
    return;
  }
  partner = { name, code };
  localStorage.setItem("nova_parfum_partner_v3", JSON.stringify(partner));
  renderPartnerView();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

categoryChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    categoryChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category;
    renderCatalog();
  });
});

function setDrawerState(open) {
  cartDrawer.classList.toggle("hidden", !open);
}

openCartBtn.addEventListener("click", () => setDrawerState(true));
closeCartBtn.addEventListener("click", () => setDrawerState(false));
cartBackdrop.addEventListener("click", () => setDrawerState(false));

orderCheckoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) {
    orderStatusText.textContent = "Səbət boşdur, əvvəlcə məhsul əlavə edin.";
    return;
  }

  const qty = cart.reduce((acc, item) => acc + item.qty, 0);
  const total = cart.reduce((acc, item) => acc + item.qty * item.price, 0);
  const commission = qty * COMMISSION_PER_UNIT;
  const customer = document.getElementById("customerFullName").value.trim();
  const address = document.getElementById("customerAddressText").value.trim();
  const summary = cart.map((i) => `${i.name} (${i.qty}x)`).join(", ");

  orders.unshift({
    id: Date.now(),
    customer,
    address,
    summary,
    total,
    commission,
    partnerCode: partner ? partner.code : ""
  });

  localStorage.setItem("nova_parfum_orders_v3", JSON.stringify(orders));
  renderOrdersView();

  orderStatusText.textContent = `Sifariş qeydə alındı! Məbləğ: ${total} AZN, Tərəfdaş payı: ${commission} AZN.`;
  cart = [];
  updateCartView();
  orderCheckoutForm.reset();
});

clearHistoryBtn.addEventListener("click", () => {
  orders = [];
  localStorage.removeItem("nova_parfum_orders_v3");
  renderOrdersView();
});

renderPartnerView();
renderOrdersView();
updateCartView();
renderCatalog();
