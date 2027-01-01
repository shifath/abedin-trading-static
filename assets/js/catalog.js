let activeCategory = "All";
let currentStoreKey = null;
let selectedItem = null;

function renderContactStrip(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const lang = getCurrentLang();
  const phoneStr = lang === 'zh'
    ? `<a href="https://wa.me/${CONTACT_INFO.whatsapp}" target="_blank" rel="noopener">+8801410035399</a> &nbsp;|&nbsp; +8613150700439 (中国)`
    : `<a href="https://wa.me/${CONTACT_INFO.whatsapp}" target="_blank" rel="noopener">+8801410035399</a> &nbsp;|&nbsp; +8613150700439 (China / 中国)`;
  el.innerHTML = `
    <div><small>${lang === 'zh' ? '领导人' : 'Leadership'}</small><strong>${CONTACT_INFO.ceo}</strong></div>
    <div><small>${lang === 'zh' ? '电话 / 中国' : 'Phone / China'}</small><span style="white-space: nowrap;">${phoneStr}</span></div>
    <div><small>${lang === 'zh' ? '订单邮箱' : 'Email Orders'}</small><a href="mailto:${CONTACT_INFO.email}">${CONTACT_INFO.email}</a></div>
    <div><small>${lang === 'zh' ? '办公地址' : 'Office'}</small><span>${lang === 'zh' ? CONTACT_INFO.address_zh : CONTACT_INFO.address}</span></div>
  `;
}

function updateNavigationAndLangButton() {
  // Update nav links text if present
  const navLinks = document.querySelectorAll(".nav-links a");
  if (navLinks.length >= 4) {
    navLinks[0].textContent = t('allStores');
    navLinks[1].textContent = t('abedinTrading');
    navLinks[2].textContent = t('samsStallion');
    navLinks[3].textContent = t('satinTradeInt');
  }

  // Inject or update language toggle button in nav-links
  const navContainer = document.querySelector(".nav-links");
  if (navContainer && !document.getElementById("lang-toggle-btn")) {
    const langBtn = document.createElement("button");
    langBtn.id = "lang-toggle-btn";
    langBtn.className = "btn btn-ghost";
    langBtn.style.cssText = "padding: 0.4rem 0.75rem; font-size: 0.85rem; font-weight: 700; margin-left: 0.4rem; cursor: pointer;";
    langBtn.innerHTML = `🌐 ${t('langButton')}`;
    langBtn.onclick = toggleLanguage;
    navContainer.appendChild(langBtn);
  }
}

function initStorefront(storeKey) {
  currentStoreKey = storeKey;
  const cfg = STORE_CONFIG[storeKey];
  if (!cfg) return;

  updateNavigationAndLangButton();

  document.getElementById("store-title").textContent = getStoreText(storeKey, "heroTitle");
  document.getElementById("store-desc").textContent = getStoreText(storeKey, "heroDesc");
  document.getElementById("store-tagline").textContent = getStoreText(storeKey, "tagline");

  // Update search input placeholder
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    if (storeKey === "abedin_trading") searchInput.placeholder = t('searchPlaceholder');
    else if (storeKey === "sams_stallion") searchInput.placeholder = t('searchStallion');
    else if (storeKey === "satin_trade_int") searchInput.placeholder = t('searchSti');
  }

  const categories = getStoreText(storeKey, "categories");
  const filtersEl = document.getElementById("category-filters");
  if (filtersEl && Array.isArray(categories)) {
    filtersEl.innerHTML = categories.map(cat => {
      // If activeCategory is "All" or matches translated/english category
      const isActive = (cat === activeCategory || (activeCategory === "All" && (cat === "All" || cat === "全部")));
      return `<button class="filter-btn ${isActive ? "active" : ""}" data-cat="${cat}">${cat}</button>`;
    }).join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      filtersEl.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === activeCategory));
      renderProducts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderProducts);
  }
  renderContactStrip("contact-strip");
  renderProducts();
}

function renderProducts() {
  const cfg = STORE_CONFIG[currentStoreKey];
  const q = (document.getElementById("search-input")?.value || "").trim().toLowerCase();
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const categories = getStoreText(currentStoreKey, "categories");
  const allLabel = categories?.[0] || "All";

  const items = CATALOG_ITEMS.filter(item => {
    if (item.store !== currentStoreKey) return false;
    const itemCat = getItemText(item, "category");
    if (activeCategory !== allLabel && activeCategory !== "All" && itemCat !== activeCategory && item.category !== activeCategory) return false;
    if (!q) return true;
    const name = getItemText(item, "name").toLowerCase();
    const specs = getItemText(item, "specs").toLowerCase();
    const cat = itemCat.toLowerCase();
    const sku = item.sku.toLowerCase();
    return [sku, name, cat, specs].some(v => v.includes(q));
  });

  if (!items.length) {
    grid.innerHTML = `<p style="color:var(--muted)">${getCurrentLang() === 'zh' ? '没有找到符合条件的产品。' : 'No items match your filter.'}</p>`;
    return;
  }

  const orderBtnLabel = getStoreText(currentStoreKey, "orderLabel");
  const viewGalleryLabel = t('viewGallery');
  const modelsLabel = getCurrentLang() === 'zh' ? '个型号' : 'Models';

  grid.innerHTML = items.map(item => {
    const imageCount = (item.images && item.images.length > 1) ? item.images.length : 0;
    const itemName = getItemText(item, "name");
    const itemCat = getItemText(item, "category");
    const itemSpecs = getItemText(item, "specs");
    return `
      <article class="card">
        <div class="card-media" onclick="openProductModal('${item.id}')" title="Click to view gallery & grouped models">
          <img src="${item.image}" alt="${itemName}" onerror="this.src='${cfg.logo}';this.style.objectFit='contain';this.style.padding='16px';">
          ${imageCount > 1 ? `<span class="photo-count-badge">📷 ${imageCount} ${modelsLabel}</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-top"><span>${itemCat}</span><span>${item.sku}</span></div>
          <h3 style="cursor: pointer;" onclick="openProductModal('${item.id}')">${itemName}</h3>
          <p class="specs">${itemSpecs}</p>
          <div class="meta-row" style="justify-content: space-between; align-items: center;">
            <button class="btn btn-ghost" style="font-size:0.78rem; padding: 0.4rem 0.6rem;" onclick="openProductModal('${item.id}')">${viewGalleryLabel}</button>
            <button class="btn" onclick="openInquiry('${item.id}')">${orderBtnLabel}</button>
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
  
  document.getElementById("modal-product-title").textContent = getItemText(currentProduct, "name");
  document.getElementById("modal-product-cat").textContent = getItemText(currentProduct, "category");
  document.getElementById("modal-product-sku").textContent = currentProduct.sku;
  document.getElementById("modal-product-specs").textContent = getItemText(currentProduct, "specs");

  const images = (currentProduct.images && currentProduct.images.length) ? currentProduct.images : [currentProduct.image];
  
  document.getElementById("modal-main-img").src = images[0];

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
  const storeName = getStoreText(selectedItem.store, "name");
  const itemName = getItemText(selectedItem, "name");

  document.getElementById("inquiry-item-summary").textContent =
    `${storeName} · ${itemName} (${selectedItem.sku})`;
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
  const storeName = getStoreText(selectedItem.store, "name");
  const itemName = getItemText(selectedItem, "name");
  const name = document.getElementById("inq-name").value.trim() || "Buyer";
  const company = document.getElementById("inq-company").value.trim();
  const qty = document.getElementById("inq-qty").value.trim() || "1 unit";
  const notes = document.getElementById("inq-notes").value.trim();

  const subject = encodeURIComponent(`Order Inquiry: ${storeName} - ${selectedItem.sku}`);
  const bodyText = [
    `Storefront: ${storeName}`,
    `Item: ${itemName} (${selectedItem.sku})`,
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
