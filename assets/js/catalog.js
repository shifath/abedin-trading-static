let activeCategory = "All";
let currentStoreKey = null;
let selectedItem = null;

function renderContactStrip(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = `
    <div><small>Leadership</small><strong>${CONTACT_INFO.ceo}</strong></div>
    <div><small>Phone / China</small><span>${CONTACT_INFO.phones}</span></div>
    <div><small>Email Orders</small><a href="mailto:${CONTACT_INFO.email}">${CONTACT_INFO.email}</a></div>
    <div><small>Office</small><span>${CONTACT_INFO.address}</span></div>
  `;
}

function initStorefront(storeKey) {
  currentStoreKey = storeKey;
  const cfg = STORE_CONFIG[storeKey];
  if (!cfg) return;

  document.getElementById("store-title").textContent = cfg.heroTitle;
  document.getElementById("store-desc").textContent = cfg.heroDesc;
  document.getElementById("store-tagline").textContent = cfg.tagline;

  const filtersEl = document.getElementById("category-filters");
  filtersEl.innerHTML = cfg.categories.map(cat =>
    `<button class="filter-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    filtersEl.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === activeCategory));
    renderProducts();
  });

  document.getElementById("search-input").addEventListener("input", renderProducts);
  renderContactStrip("contact-strip");
  renderProducts();
}

function renderProducts() {
  const cfg = STORE_CONFIG[currentStoreKey];
  const q = (document.getElementById("search-input").value || "").trim().toLowerCase();
  const grid = document.getElementById("catalog-grid");

  const items = CATALOG_ITEMS.filter(item => {
    if (item.store !== currentStoreKey) return false;
    if (activeCategory !== "All" && item.category !== activeCategory) return false;
    if (!q) return true;
    return [item.sku, item.name, item.category, item.specs].some(v => v.toLowerCase().includes(q));
  });

  if (!items.length) {
    grid.innerHTML = `<p style="color:var(--muted)">No items match your filter.</p>`;
    return;
  }

  grid.innerHTML = items.map(item => {
    const imageCount = (item.images && item.images.length > 1) ? item.images.length : 0;
    return `
      <article class="card">
        <div class="card-media" onclick="openProductModal('${item.id}')" title="Click to view gallery & grouped models">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='${cfg.logo}';this.style.objectFit='contain';this.style.padding='16px';">
          ${imageCount > 1 ? `<span class="photo-count-badge">📷 ${imageCount} Models</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-top"><span>${item.category}</span><span>${item.sku}</span></div>
          <h3 style="cursor: pointer;" onclick="openProductModal('${item.id}')">${item.name}</h3>
          <p class="specs">${item.specs}</p>
          <div class="meta-row" style="justify-content: space-between; align-items: center;">
            <button class="btn btn-ghost" style="font-size:0.78rem; padding: 0.4rem 0.6rem;" onclick="openProductModal('${item.id}')">View Gallery</button>
            <button class="btn" onclick="openInquiry('${item.id}')">${cfg.orderLabel}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

let currentProduct = null;

function openProductModal(itemId) {
  currentProduct = CATALOG_ITEMS.find(i => i.id === itemId);
  if (!currentProduct) return;
  const cfg = STORE_CONFIG[currentProduct.store];
  
  document.getElementById("modal-product-title").textContent = currentProduct.name;
  document.getElementById("modal-product-cat").textContent = currentProduct.category;
  document.getElementById("modal-product-sku").textContent = currentProduct.sku;
  document.getElementById("modal-product-specs").textContent = currentProduct.specs;

  const images = (currentProduct.images && currentProduct.images.length) ? currentProduct.images : [currentProduct.image];
  
  // Set initial main image
  document.getElementById("modal-main-img").src = images[0];

  // Render thumbnails
  const thumbContainer = document.getElementById("modal-thumbnails");
  thumbContainer.innerHTML = images.map((img, idx) => `
    <div class="thumb-item ${idx === 0 ? "active" : ""}" onclick="switchModalImage('${img}', this)">
      <img src="${img}" alt="Model ${idx + 1}" onerror="this.src='${cfg.logo}'">
    </div>
  `).join("");

  document.getElementById("product-modal").classList.add("open");
}

function switchModalImage(imgSrc, thumbEl) {
  document.getElementById("modal-main-img").src = imgSrc;
  document.querySelectorAll(".thumb-item").forEach(el => el.classList.remove("active"));
  if (thumbEl) thumbEl.classList.add("active");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.remove("open");
}

function openInquiryFromModal() {
  if (!currentProduct) return;
  closeProductModal();
  openInquiry(currentProduct.id);
}

function openInquiry(itemId) {
  selectedItem = CATALOG_ITEMS.find(i => i.id === itemId);
  if (!selectedItem) return;
  const cfg = STORE_CONFIG[selectedItem.store];
  document.getElementById("inquiry-item-summary").textContent =
    `${cfg.name} · ${selectedItem.name} (${selectedItem.sku})`;
  document.getElementById("inq-qty").value = "1";
  document.getElementById("inquiry-modal").classList.add("open");
  updateInquiryLinks();
}

function closeInquiry() {
  document.getElementById("inquiry-modal").classList.remove("open");
}

function updateInquiryLinks() {
  if (!selectedItem) return;
  const cfg = STORE_CONFIG[selectedItem.store];
  const name = document.getElementById("inq-name").value.trim() || "Buyer";
  const company = document.getElementById("inq-company").value.trim();
  const qty = document.getElementById("inq-qty").value.trim() || "1 unit";
  const notes = document.getElementById("inq-notes").value.trim();

  const subject = encodeURIComponent(`Order Inquiry: ${cfg.name} - ${selectedItem.sku}`);
  const bodyText = [
    `Storefront: ${cfg.name}`,
    `Item: ${selectedItem.name} (${selectedItem.sku})`,
    `Requested Quantity: ${qty}`,
    `Buyer: ${name}${company ? ` (${company})` : ""}`,
    notes ? `Notes: ${notes}` : ""
  ].filter(Boolean).join("\n");

  document.getElementById("mailto-link").href =
    `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  document.getElementById("whatsapp-link").href =
    `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(bodyText)}`;
}

["inq-name", "inq-company", "inq-qty", "inq-notes"].forEach(id => {
  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === id) updateInquiryLinks();
  });
});
