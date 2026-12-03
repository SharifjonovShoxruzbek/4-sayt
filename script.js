const ecoProducts = [
  {
    id: 1,
    name: "Borosilikat Shisha Termos",
    cat: "home",
    catLabel: "Uy uchun",
    focusLabel: "Zero Plastic",
    price: 24,
    desc: "Issiq va sovuq ichimliklar uchun bambuk qopqoqli, hidsiz va mustahkam shisha idish."
  },
  {
    id: 2,
    name: "Tabiiy Kanop Shopper Sumka",
    cat: "carry",
    catLabel: "Sayohat & Sumka",
    focusLabel: "Reusable Bag",
    price: 18,
    desc: "Kundalik xaridlar uchun chidamli, yuviladigan va yengil kanop matoli sumka."
  },
  {
    id: 3,
    name: "Bambuk Tish Tozalash To‘plami",
    cat: "care",
    catLabel: "Parvarish",
    focusLabel: "Bio Fiber",
    price: 14,
    desc: "Bioparchalanuvchi bambuk tutqichli va yumshoq tolali 4 talik parvarish to‘plami."
  },
  {
    id: 4,
    name: "Qattiq Tabiiy Sovun To‘plami",
    cat: "care",
    catLabel: "Parvarish",
    focusLabel: "Botanical",
    price: 16,
    desc: "Zaytun va evkalipt ekstraktlari asosida tayyorlangan, qo‘shimcha qadoqsiz sovunlar."
  },
  {
    id: 5,
    name: "Mumli Oziq-Ovqat Qoplamlari",
    cat: "home",
    catLabel: "Uy uchun",
    focusLabel: "Beeswax Wrap",
    price: 19,
    desc: "Oziq-ovqatni yangi saqlash uchun bir martalik plyonka o‘rnini bosuvchi tabiiy matolar."
  },
  {
    id: 6,
    name: "Yo‘l Uchun Sayohat Organayzeri",
    cat: "carry",
    catLabel: "Sayohat & Sumka",
    focusLabel: "Smart Travel",
    price: 29,
    desc: "Kabel, hujjat va mayda buyumlarni tartibli saqlash uchun ixcham sayohat g‘ilofi."
  }
];

let selectedCat = "all";
let searchText = "";

const ecoGrid = document.getElementById("ecoGrid");
const ecoFilters = document.getElementById("ecoFilters");
const ecoSearch = document.getElementById("ecoSearch");
const ecoFocusText = document.getElementById("ecoFocusText");

const orderModal = document.getElementById("orderModal");
const openOrderTopBtn = document.getElementById("openOrderTopBtn");
const openOrderHeroBtn = document.getElementById("openOrderHeroBtn");
const closeOrderBtn = document.getElementById("closeOrderBtn");
const orderForm = document.getElementById("orderForm");
const orderItem = document.getElementById("orderItem");
const orderStatus = document.getElementById("orderStatus");

function renderEcoProducts() {
  const matches = ecoProducts.filter((item) => {
    const okCat = selectedCat === "all" || item.cat === selectedCat;
    const okSearch =
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchText.toLowerCase()) ||
      item.catLabel.toLowerCase().includes(searchText.toLowerCase());
    return okCat && okSearch;
  });

  if (matches.length === 0) {
    ecoGrid.innerHTML = `<p style="color:#94a3b8;">Mos ekologik mahsulot topilmadi.</p>`;
    return;
  }

  ecoGrid.innerHTML = matches
    .map(
      (item) => `
      <article class="eco-card" onmouseenter="ecoFocusText.textContent = '${item.focusLabel}'">
        <div>
          <span class="eco-badge">${item.catLabel}</span>
          <h3 class="eco-title">${item.name}</h3>
          <p class="eco-desc">${item.desc}</p>
        </div>
        <div class="eco-foot">
          <span class="eco-price">$${item.price}</span>
          <button type="button" class="eco-select-btn" onclick="openOrderModal('${item.name}')">
            Tanlash
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function openOrderModal(productName = "") {
  orderItem.value = productName;
  orderStatus.textContent = "";
  orderModal.classList.add("open");
  orderModal.setAttribute("aria-hidden", "false");
}

function closeOrderModal() {
  orderModal.classList.remove("open");
  orderModal.setAttribute("aria-hidden", "true");
}

ecoFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".eco-filter");
  if (!btn) return;

  document.querySelectorAll(".eco-filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedCat = btn.dataset.cat;
  renderEcoProducts();
});

ecoSearch.addEventListener("input", (e) => {
  searchText = e.target.value.trim();
  renderEcoProducts();
});

openOrderTopBtn.addEventListener("click", () => openOrderModal());
openOrderHeroBtn.addEventListener("click", () => openOrderModal());
closeOrderBtn.addEventListener("click", closeOrderModal);

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const userName = document.getElementById("orderName").value.trim();
  const chosen = orderItem.value.trim();
  orderStatus.textContent = `Rahmat, ${userName}! "${chosen}" bo‘yicha so‘rovingiz qabul qilindi.`;
  orderForm.reset();
  orderItem.value = chosen;
});

renderEcoProducts();