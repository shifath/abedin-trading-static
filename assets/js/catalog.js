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

  grid.innerHTML = items.map(item => `
    <article class="card">
      <div class="card-media">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='${cfg.logo}';this.style.objectFit='contain';this.style.padding='16px';">
      </div>
      <div class="card-body">
        <div class="card-top"><span>${item.category}</span><span>${item.sku}</span></div>
        <h3>${item.name}</h3>
        <p class="specs">${item.specs}</p>
        <div class="meta-row">
          <div>
            <div class="price">${item.price}</div>
            <small style="color:var(--muted)">MOQ: ${item.moq}</small>
          </div>
          <button class="btn" onclick="openInquiry('${item.id}')">${cfg.orderLabel}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openInquiry(itemId) {
  selectedItem = CATALOG_ITEMS.find(i => i.id === itemId);
  if (!selectedItem) return;
  const cfg = STORE_CONFIG[selectedItem.store];
  document.getElementById("inquiry-item-summary").textContent =
    `${cfg.name} · ${selectedItem.name} (${selectedItem.sku}) — MOQ: ${selectedItem.moq}`;
  document.getElementById("inq-qty").value = selectedItem.moq;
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
  const qty = document.getElementById("inq-qty").value.trim() || selectedItem.moq;
  const notes = document.getElementById("inq-notes").value.trim();

  const subject = encodeURIComponent(`Order Inquiry: ${cfg.name} - ${selectedItem.sku}`);
  const bodyText = [
    `Storefront: ${cfg.name}`,
    `Item: ${selectedItem.name} (${selectedItem.sku})`,
    `Requested Qty / MOQ: ${qty}`,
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