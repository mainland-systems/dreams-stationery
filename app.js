const DREAMS_WHATSAPP_NUMBER = "919656933568";
const SHEETS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxzZ1Hb9X8Jq33fHDLYtjQGevB9l-BjuUHAIw33xymLQgucEGFyJF3zLxlUMHLiSppd/exec";
const FALLBACK_CATALOG = [
  {
    id: "DRM-ORIG-2B10",
    sku: "DRM-ORIG-2B10",
    line: "originals",
    lineLabel: "DREAMS ORIGINAL",
    category: "pencils",
    presets: ["all", "originals", "school"],
    name: "Dreams Classic 2B Pencil (Pack of 10)",
    description: "2B Graphite · Teal-Dipped Wood · 10 Pencils / Pack",
    spec: "2B Graphite · Teal-Dipped Wood · 10 Pencils / Pack",
    retailPrice: 80,
    retailUnit: "per pack (10 pencils)",
    b2bPrice: 680,
    b2bUnit: "per box (10 packs / 100 pcs)",
    b2bMoq: 1,
    photo: "dreams-pencil.jpg",
    art: "dreams-pencil"
  },
  {
    id: "DRM-ORIG-HW10",
    sku: "DRM-ORIG-HW10",
    line: "originals",
    lineLabel: "STUDENT EDITION",
    category: "pencils",
    presets: ["all", "originals", "school"],
    name: "Student Handwriting Edition Pencils",
    description: "Kerala School Campaign Edition · 10 Pencils / Pack",
    spec: "Kerala School Campaign Edition · 10 Pencils / Pack",
    retailPrice: 95,
    retailUnit: "per pack (10 pencils)",
    b2bPrice: 780,
    b2bUnit: "per box (10 packs / 100 pcs)",
    b2bMoq: 1,
    photo: null,
    art: "dreams-pencil"
  },
  {
    id: "TRD-A4-75G",
    sku: "TRD-A4-75G",
    line: "trade",
    lineLabel: "TRADE SUPPLY",
    category: "paper",
    presets: ["all", "office", "school"],
    name: "A4 Multi-Purpose Copier Paper — 75 GSM",
    description: "A4 (210 × 297 mm) · 75 GSM · 500 Sheets / Ream",
    spec: "A4 (210 × 297 mm) · 75 GSM · 500 Sheets / Ream",
    retailPrice: 290,
    retailUnit: "per ream (500 sheets)",
    b2bPrice: 1320,
    b2bUnit: "per carton (5 reams / 2,500 sheets)",
    b2bMoq: 1,
    photo: null,
    art: "a4-ream"
  },
  {
    id: "TRD-A4-PRJ",
    sku: "TRD-A4-PRJ",
    line: "trade",
    lineLabel: "TRADE SUPPLY",
    category: "paper",
    presets: ["all", "school"],
    name: "Ruled & Unruled A4 Project Sheets",
    description: "A4 Assignment Stock · Pack of 100 Sheets",
    spec: "A4 Assignment Stock · Pack of 100 Sheets",
    retailPrice: 65,
    retailUnit: "per pack (100 sheets)",
    b2bPrice: 1100,
    b2bUnit: "per bundle (20 packs)",
    b2bMoq: 1,
    photo: null,
    art: "a4-ream"
  },
  {
    id: "DRM-NB-A5R",
    sku: "DRM-NB-A5R",
    line: "originals",
    lineLabel: "DREAMS ORIGINAL",
    category: "notebooks",
    presets: ["all", "originals", "school", "office"],
    name: "Minimal Ruled Study Notebook — A5",
    description: "A5 Format · Ruled Pages · Archival Cream Stock",
    spec: "A5 Format · Ruled Pages · Archival Cream Stock",
    retailPrice: 120,
    retailUnit: "per notebook",
    b2bPrice: 1680,
    b2bUnit: "per bundle (20 notebooks)",
    b2bMoq: 1,
    photo: null,
    art: "notebook"
  },
  {
    id: "TRD-NB-K200",
    sku: "TRD-NB-K200",
    line: "trade",
    lineLabel: "TRADE SUPPLY",
    category: "notebooks",
    presets: ["all", "school"],
    name: "King-Size Single Line School Register (200 Pages)",
    description: "King Size · 200 Pages · Hard-Spined",
    spec: "King Size · 200 Pages · Hard-Spined",
    retailPrice: 75,
    retailUnit: "per register",
    b2bPrice: 1350,
    b2bUnit: "per bundle (24 registers)",
    b2bMoq: 1,
    photo: null,
    art: "notebook"
  },
  {
    id: "TRD-PN-G05",
    sku: "TRD-PN-G05",
    line: "trade",
    lineLabel: "TRADE SUPPLY",
    category: "pens",
    presets: ["all", "school", "office"],
    name: "0.5mm Fine-Tip Gel & Exam Pen",
    description: "0.5mm Tip · Waterproof Ink · Box of 20",
    spec: "0.5mm Tip · Waterproof Ink · Box of 20",
    retailPrice: 20,
    retailUnit: "per pen",
    b2bPrice: 310,
    b2bUnit: "per box (20 pens)",
    b2bMoq: 1,
    photo: null,
    art: "pen"
  },
  {
    id: "TRD-OFF-GS01",
    sku: "TRD-OFF-GS01",
    line: "trade",
    lineLabel: "TRADE SUPPLY",
    category: "office",
    presets: ["all", "school", "office"],
    name: "Precision Scale, Set Squares & Drafting Kit",
    description: "Calibrated Millimeter Scale · Set of 4 Tools",
    spec: "Calibrated Millimeter Scale · Set of 4 Tools",
    retailPrice: 110,
    retailUnit: "per kit",
    b2bPrice: 1750,
    b2bUnit: "per box (20 kits)",
    b2bMoq: 1,
    photo: null,
    art: "pen"
  }
];

let CATALOG = [...FALLBACK_CATALOG];
let isSubmittingSlip = false;

const state = {
  route: "catalog",
  mode: "retail",
  preset: "all",
  category: "all",
  search: "",
  selectedProductId: null,
  qtyMap: {},
  slip: {}
};

function initQuantities() {
  CATALOG.forEach((item) => {
    if (!state.qtyMap[item.id]) {
      state.qtyMap[item.id] = getMinQty(item, state.mode);
    }
  });
}

function mapSheetItem(raw) {
  const sku = String(raw.sku || raw.id || "").trim();
  const line = String(raw.line || "trade").toLowerCase();
  const cat = String(raw.category || "office").toLowerCase();
  const presets = ["all"];
  if (line === "originals") presets.push("originals");
  if (["pencils", "notebooks", "paper", "pens", "office"].includes(cat)) presets.push("school");
  if (["paper", "pens", "office", "notebooks"].includes(cat)) presets.push("office");

  let art = "pen";
  if (cat === "pencils") art = "dreams-pencil";
  else if (cat === "paper") art = "a4-ream";
  else if (cat === "notebooks") art = "notebook";

  return {
    id: sku,
    sku,
    line,
    lineLabel: line === "originals" ? "DREAMS ORIGINAL" : "TRADE SUPPLY",
    category: cat,
    presets,
    name: raw.name,
    description: raw.spec || raw.name,
    spec: raw.spec || "Standard Trade Specification",
    retailPrice: Number(raw.retailPrice) || 0,
    retailUnit: raw.retailUnit || "per pack",
    b2bPrice: Number(raw.b2bPrice) || 0,
    b2bUnit: raw.b2bUnit || "per box",
    b2bMoq: Math.max(1, Number(raw.b2bMoq) || 1),
    photo: sku === "DRM-ORIG-2B10" ? "dreams-pencil.jpg" : null,
    art
  };
}

async function syncCatalogFromSheet() {
  if (!SHEETS_WEB_APP_URL) return;
  try {
    const res = await fetch(SHEETS_WEB_APP_URL, { method: "GET" });
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.items) && data.items.length > 0) {
      CATALOG = data.items.map(mapSheetItem);
      initQuantities();
      renderGrid();
      if (state.route === "product" && state.selectedProductId) {
        renderProductDetail(state.selectedProductId);
      }
      renderSlipPage();
    }
  } catch (err) {
    console.warn("Using local catalog cache:", err);
  }
}

async function logSlipToSheet(payload) {
  if (!SHEETS_WEB_APP_URL) return { ok: false, error: "Missing webhook URL" };
  try {
    const res = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    console.warn("Sheet intake log failed:", err);
    return { ok: false, error: String(err) };
  }
}

const el = {
  body: document.body,
  scrollRule: document.getElementById("scrollRule"),
  viewCatalog: document.getElementById("view-catalog"),
  viewProduct: document.getElementById("view-product"),
  viewSlip: document.getElementById("view-slip"),
  navCatalog: document.getElementById("navCatalog"),
  navSlip: document.getElementById("navSlip"),
  headerCount: document.getElementById("headerCount"),
  btnRetail: document.getElementById("btnRetail"),
  btnB2B: document.getElementById("btnB2B"),
  categoryTabs: document.getElementById("categoryTabs"),
  searchInput: document.getElementById("searchInput"),
  resultCountLabel: document.getElementById("resultCountLabel"),
  activeTermLabel: document.getElementById("activeTermLabel"),
  productGrid: document.getElementById("productGrid"),
  backToCatalogBtn: document.getElementById("backToCatalogBtn"),
  detailBreadcrumb: document.getElementById("detailBreadcrumb"),
  productDetailContainer: document.getElementById("productDetailContainer"),
  slipBackBtn: document.getElementById("slipBackBtn"),
  slipPageModeTag: document.getElementById("slipPageModeTag"),
  clearAllSlipBtn: document.getElementById("clearAllSlipBtn"),
  slipItemsList: document.getElementById("slipItemsList"),
  slipDispatchForm: document.getElementById("slipDispatchForm"),
  dispatchSubmitBtn: document.getElementById("dispatchSubmitBtn"),
  buyerName: document.getElementById("buyerName"),
  buyerPhone: document.getElementById("buyerPhone"),
  buyerAddress: document.getElementById("buyerAddress"),
  buyerPinCode: document.getElementById("buyerPinCode"),
  b2bFormFields: document.getElementById("b2bFormFields"),
  businessName: document.getElementById("businessName"),
  buyerTown: document.getElementById("buyerTown"),
  gstNumber: document.getElementById("gstNumber"),
  deliveryNote: document.getElementById("deliveryNote"),
  totalLineCount: document.getElementById("totalLineCount"),
  slipGrandTotal: document.getElementById("slipGrandTotal"),
  copyTicketBtn: document.getElementById("copyTicketBtn"),
  ticketPreviewBox: document.getElementById("ticketPreviewBox"),
  ticketStatus: document.getElementById("ticketStatus"),
  ticketPreviewText: document.getElementById("ticketPreviewText"),
  barModeTag: document.getElementById("barModeTag"),
  barSummaryText: document.getElementById("barSummaryText"),
  barTotal: document.getElementById("barTotal")
};

function formatINR(n) {
  return `₹${Number(n || 0).toLocaleString("en-IN")}`;
}

function getPrice(item, mode = state.mode) {
  return mode === "b2b" ? item.b2bPrice : item.retailPrice;
}

function getUnit(item, mode = state.mode) {
  return mode === "b2b" ? item.b2bUnit : item.retailUnit;
}

function getMinQty(item, mode = state.mode) {
  return mode === "b2b" ? item.b2bMoq : 1;
}

function toggleSlipItem(id, explicitQty = null) {
  const item = CATALOG.find((c) => c.id === id);
  if (!item) return;
  const key = `${state.mode}:${id}`;

  if (state.slip[key] && explicitQty === null) {
    delete state.slip[key];
  } else {
    const qty = Math.max(getMinQty(item), explicitQty ?? state.qtyMap[id] ?? 1);
    state.slip[key] = { id, mode: state.mode, qty };
  }

  renderGrid();
  if (state.route === "product" && state.selectedProductId === id) {
    renderProductDetail(id);
  }
  renderSlipPage();
}

function renderSvgPlate(type) {
  if (type === "dreams-pencil") {
    return `<svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
      <rect x="62" y="14" width="136" height="92" rx="3" fill="#FBF9F4" stroke="#171716" stroke-width="1.4"/>
      <rect x="78" y="24" width="12" height="72" fill="#D9B382" stroke="#171716" stroke-width="1.1"/>
      <rect x="78" y="82" width="12" height="14" fill="#0F8A8C"/>
      <rect x="98" y="24" width="12" height="72" fill="#D9B382" stroke="#171716" stroke-width="1.1"/>
      <rect x="98" y="82" width="12" height="14" fill="#0F8A8C"/>
      <rect x="118" y="24" width="12" height="72" fill="#D9B382" stroke="#171716" stroke-width="1.1"/>
      <rect x="118" y="82" width="12" height="14" fill="#0F8A8C"/>
      <rect x="138" y="24" width="12" height="72" fill="#D9B382" stroke="#171716" stroke-width="1.1"/>
      <rect x="138" y="82" width="12" height="14" fill="#0F8A8C"/>
      <rect x="158" y="24" width="12" height="72" fill="#D9B382" stroke="#171716" stroke-width="1.1"/>
      <rect x="158" y="82" width="12" height="14" fill="#0F8A8C"/>
      <rect x="62" y="42" width="136" height="32" fill="#ECE4D0" stroke="#171716" stroke-width="1.2"/>
      <rect x="62" y="66" width="136" height="8" fill="#0F8A8C"/>
      <text x="130" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600" fill="#171716">DREAMS 2B</text>
    </svg>`;
  }
  if (type === "a4-ream") {
    return `<svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
      <rect x="52" y="26" width="156" height="72" fill="#E7E0CF" stroke="#171716" stroke-width="1.4"/>
      <rect x="46" y="20" width="156" height="72" fill="#FBF9F4" stroke="#171716" stroke-width="1.4"/>
      <rect x="46" y="20" width="44" height="72" fill="#0F8A8C"/>
      <text x="144" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#171716">A4 · 75 GSM</text>
      <text x="144" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#767166">500 SHEETS</text>
    </svg>`;
  }
  if (type === "notebook") {
    return `<svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
      <rect x="74" y="14" width="112" height="92" rx="3" fill="#FBF9F4" stroke="#171716" stroke-width="1.4"/>
      <rect x="74" y="14" width="14" height="92" fill="#0F8A8C" stroke="#171716" stroke-width="1.2"/>
      <line x1="100" y1="38" x2="170" y2="38" stroke="#171716" stroke-opacity="0.35" stroke-width="1.4"/>
      <line x1="100" y1="54" x2="170" y2="54" stroke="#171716" stroke-opacity="0.35" stroke-width="1.4"/>
      <line x1="100" y1="70" x2="150" y2="70" stroke="#171716" stroke-opacity="0.35" stroke-width="1.4"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
    <g class="motion-pencil">
      <rect x="42" y="48" width="152" height="16" rx="8" fill="#FBF9F4" stroke="#171716" stroke-width="1.4"/>
      <rect x="64" y="48" width="54" height="16" fill="#0F8A8C"/>
      <polygon points="194,51 220,56 194,61" fill="#171716"/>
    </g>
    <line x1="42" y1="82" x2="218" y2="82" stroke="#171716" stroke-opacity="0.25" stroke-width="1.2" stroke-dasharray="4 4"/>
  </svg>`;
}

function renderProductMedia(item) {
  if (item.photo) {
    return `
      <img
        src="${item.photo}"
        alt="${item.name}"
        class="prod-photo"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
      />
      <div style="display:none;width:100%;text-align:center;">${renderSvgPlate(item.art)}</div>
    `;
  }
  return renderSvgPlate(item.art);
}

function navigateTo(route, productId = null) {
  state.route = route;
  if (productId) state.selectedProductId = productId;

  el.viewCatalog.hidden = route !== "catalog";
  el.viewProduct.hidden = route !== "product";
  el.viewSlip.hidden = route !== "slip";

  el.navCatalog.classList.toggle("is-active", route === "catalog" || route === "product");
  el.navSlip.classList.toggle("is-active", route === "slip");

  if (route === "product" && state.selectedProductId) {
    renderProductDetail(state.selectedProductId);
  }
  if (route === "slip") {
    renderSlipPage();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setMode(nextMode) {
  state.mode = nextMode;
  const isB2B = nextMode === "b2b";

  el.body.classList.toggle("mode-retail", !isB2B);
  el.body.classList.toggle("mode-b2b", isB2B);
  el.btnRetail.classList.toggle("is-active", !isB2B);
  el.btnB2B.classList.toggle("is-active", isB2B);

  el.activeTermLabel.textContent = isB2B
    ? "ACTIVE TERMS: B2B BOX / CARTON RATES + MOQ"
    : "ACTIVE TERMS: RETAIL PACK PRICING";
  el.barModeTag.textContent = isB2B ? "B2B" : "RETAIL";
  el.slipPageModeTag.textContent = isB2B ? "B2B WHOLESALE QUOTE SLIP" : "RETAIL ORDER SLIP";
  el.b2bFormFields.hidden = !isB2B;

  CATALOG.forEach((item) => {
    state.qtyMap[item.id] = getMinQty(item, nextMode);
  });

  renderGrid();
  if (state.route === "product" && state.selectedProductId) {
    renderProductDetail(state.selectedProductId);
  }
  renderSlipPage();
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  return CATALOG.filter((item) => {
    const presetOk = state.preset === "all" || item.presets.includes(state.preset);
    const catOk = state.category === "all" || item.category === state.category;
    const textOk =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return presetOk && catOk && textOk;
  });
}

function renderGrid() {
  const items = getFilteredProducts();
  const isB2B = state.mode === "b2b";
  el.resultCountLabel.textContent = `Showing ${items.length} SKU${items.length === 1 ? "" : "s"}`;

  if (!items.length) {
    el.productGrid.innerHTML = `<div class="empty-box">No SKUs match "${state.search}". Try clearing filters.</div>`;
    return;
  }

  el.productGrid.innerHTML = items
    .map((item) => {
      const qty = Math.max(getMinQty(item), state.qtyMap[item.id] || 1);
      const inSlip = Boolean(state.slip[`${state.mode}:${item.id}`]);
      return `
        <article class="prod-card ${inSlip ? "is-selected" : ""}">
          <div>
            <div class="prod-art" data-open-product="${item.id}" title="View full SKU specification">
              <span class="sku-pill">${item.sku}</span>
              <span class="line-pill">${item.lineLabel}</span>
              ${renderProductMedia(item)}
            </div>

            <div class="prod-body">
              <button type="button" class="prod-title" data-open-product="${item.id}">${item.name}</button>
              <p class="prod-desc">${item.description}</p>
              <div class="prod-price-line">
                <span class="prod-price">${formatINR(getPrice(item))}</span>
                <span class="prod-unit">${getUnit(item)}${isB2B ? ` · MOQ ${item.b2bMoq}` : ""}</span>
              </div>
            </div>
          </div>

          <div class="prod-foot">
            <div class="stepper">
              <button type="button" class="step-dec" data-id="${item.id}" aria-label="Decrease">−</button>
              <span>${qty}</span>
              <button type="button" class="step-inc" data-id="${item.id}" aria-label="Increase">+</button>
            </div>
            <button type="button" class="add-btn ${inSlip ? "is-added" : ""}" data-add="${item.id}">
              ${inSlip ? "Remove ✓" : isB2B ? "Add Quote" : "Add Slip"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderProductDetail(id) {
  const item = CATALOG.find((c) => c.id === id);
  if (!item) return;

  const isB2B = state.mode === "b2b";
  const qty = Math.max(getMinQty(item), state.qtyMap[item.id] || 1);
  const inSlip = Boolean(state.slip[`${state.mode}:${item.id}`]);

  el.detailBreadcrumb.textContent = `CATALOG / ${item.category.toUpperCase()} / ${item.sku}`;

  el.productDetailContainer.innerHTML = `
    <div class="detail-visual">${renderProductMedia(item)}</div>
    <div>
      <span class="mono tag-teal">${item.lineLabel} · ${item.sku}</span>
      <h1 class="hero-title" style="font-size:2.2rem;margin-top:0.55rem;">${item.name}</h1>
      <p class="hero-sub" style="margin-top:0.5rem;">${item.description}</p>

      <div class="spec-table">
        <div class="spec-row">
          <span class="muted">Specification</span>
          <strong>${item.spec}</strong>
        </div>
        <div class="spec-row">
          <span class="muted">Retail Rate</span>
          <strong class="mono">${formatINR(item.retailPrice)} (${item.retailUnit})</strong>
        </div>
        <div class="spec-row">
          <span class="muted">B2B / Trade Rate</span>
          <strong class="mono">${formatINR(item.b2bPrice)} (${item.b2bUnit} · MOQ ${item.b2bMoq})</strong>
        </div>
      </div>

      <div class="mono muted">QUICK QUANTITY SELECT</div>
      <div class="quick-chips">
        ${[1, 2, 5, 10, 20]
          .filter((n) => n >= getMinQty(item))
          .map((n) => `<button type="button" class="q-chip" data-qchip="${n}">${n}</button>`)
          .join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;">
        <div class="stepper">
          <button type="button" id="detailDec" aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button type="button" id="detailInc" aria-label="Increase">+</button>
        </div>
        <button type="button" class="add-btn ${inSlip ? "is-added" : ""}" id="detailAddBtn">
          ${inSlip ? "Remove from Slip ✓" : isB2B ? "Add to B2B Quote Slip" : "Add to Retail Slip"}
        </button>
        <button type="button" class="btn-secondary" id="detailGoSlipBtn">Open Order Slip →</button>
      </div>
    </div>
  `;

  document.getElementById("detailDec").addEventListener("click", () => {
    state.qtyMap[id] = Math.max(getMinQty(item), (state.qtyMap[id] || 1) - 1);
    renderGrid();
    renderProductDetail(id);
  });

  document.getElementById("detailInc").addEventListener("click", () => {
    state.qtyMap[id] = (state.qtyMap[id] || 1) + 1;
    renderGrid();
    renderProductDetail(id);
  });

  el.productDetailContainer.querySelectorAll("[data-qchip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.qtyMap[id] = Number(btn.dataset.qchip);
      renderGrid();
      renderProductDetail(id);
    });
  });

  document.getElementById("detailAddBtn").addEventListener("click", () => {
    toggleSlipItem(id, Math.max(getMinQty(item), state.qtyMap[id] || 1));
  });

  document.getElementById("detailGoSlipBtn").addEventListener("click", () => navigateTo("slip"));
}

function activeSlipEntries() {
  return Object.values(state.slip).filter((e) => e.mode === state.mode);
}

function renderSlipPage() {
  const entries = activeSlipEntries();
  const isB2B = state.mode === "b2b";

  let totalUnits = 0;
  let totalAmount = 0;

  entries.forEach((e) => {
    const item = CATALOG.find((c) => c.id === e.id);
    if (!item) return;
    totalUnits += e.qty;
    totalAmount += getPrice(item, e.mode) * e.qty;
  });

  el.headerCount.textContent = String(totalUnits);
  el.barSummaryText.textContent =
    totalUnits === 0
      ? "0 items in slip"
      : `${entries.length} SKU(s) · ${totalUnits} ${isB2B ? "box/pack(s)" : "pack(s)"}`;
  el.barTotal.textContent = formatINR(totalAmount);
  el.totalLineCount.textContent = `${entries.length} SKU(s) · ${totalUnits} qty`;
  el.slipGrandTotal.textContent = formatINR(totalAmount);

  if (!entries.length) {
    el.slipItemsList.innerHTML = `
      <div class="empty-box">
        Your ${isB2B ? "B2B wholesale quote" : "retail order"} slip is currently empty.
        Return to the catalog to select items.
      </div>
    `;
    return;
  }

  el.slipItemsList.innerHTML = entries
    .map((e) => {
      const item = CATALOG.find((c) => c.id === e.id);
      if (!item) return "";
      const unitRate = getPrice(item, e.mode);
      const subTotal = unitRate * e.qty;
      return `
        <div class="slip-row">
          <div>
            <span class="mono muted">${item.sku}</span>
            <div><strong>${item.name}</strong></div>
            <small class="muted">${formatINR(unitRate)} ${getUnit(item, e.mode)}</small>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="stepper">
              <button type="button" data-slip-dec="${e.mode}:${e.id}" aria-label="Decrease">−</button>
              <span>${e.qty}</span>
              <button type="button" data-slip-inc="${e.mode}:${e.id}" aria-label="Increase">+</button>
            </div>
            <strong class="mono">${formatINR(subTotal)}</strong>
            <button type="button" class="btn-ghost" data-slip-rm="${e.mode}:${e.id}">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function getSlipData() {
  const entries = activeSlipEntries();
  const isB2B = state.mode === "b2b";
  let total = 0;
  const itemLines = [];

  entries.forEach((e) => {
    const item = CATALOG.find((c) => c.id === e.id);
    if (!item) return;
    const sub = getPrice(item, e.mode) * e.qty;
    total += sub;
    itemLines.push(`• [${item.sku}] ${item.name} × ${e.qty} = ${formatINR(sub)}`);
  });

  return {
    mode: isB2B ? "B2B" : "RETAIL",
    contact_name: (el.buyerName.value || "").trim() || "Buyer",
    phone: (el.buyerPhone.value || "").trim(),
    address: (el.buyerAddress.value || "").trim(),
    pin_code: (el.buyerPinCode.value || "").trim(),
    business_or_school: isB2B ? (el.businessName.value || "").trim() || "Not specified" : "Retail / Individual",
    town_or_area: (el.buyerTown.value || "").trim() || "Kasaragod",
    gst_or_ref: isB2B ? (el.gstNumber.value || "").trim() : "",
    items_summary: itemLines.join("; "),
    itemLines,
    estimated_total: total,
    delivery_note: (el.deliveryNote.value || "").trim()
  };
}

function buildTicketText(slipId = null) {
  const d = getSlipData();
  const lines = [
    `DREAMS STATIONERY — ${d.mode === "B2B" ? "B2B WHOLESALE SLIP" : "RETAIL ORDER SLIP"}`,
    slipId ? `Slip Ref: ${slipId}` : null,
    `Name: ${d.contact_name}`,
    d.phone ? `Phone: ${d.phone}` : null,
    d.address ? `Full Address: ${d.address}` : null,
    `Town / Pin: ${d.town_or_area}${d.pin_code ? ` - ${d.pin_code}` : ""}`
  ].filter(Boolean);

  if (d.mode === "B2B") {
    lines.push(`Business/School: ${d.business_or_school}`);
    if (d.gst_or_ref) lines.push(`GST/Ref: ${d.gst_or_ref}`);
  }

  lines.push("---");
  lines.push(...d.itemLines);
  lines.push("---");
  lines.push(`Estimated Total: ${formatINR(d.estimated_total)}`);
  if (d.delivery_note) lines.push(`Note: ${d.delivery_note}`);
  return lines.join("\n");
}

document.querySelectorAll("[data-route]").forEach((node) => {
  node.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo(node.dataset.route);
  });
});

el.backToCatalogBtn.addEventListener("click", () => navigateTo("catalog"));
el.slipBackBtn.addEventListener("click", () => navigateTo("catalog"));

el.btnRetail.addEventListener("click", () => setMode("retail"));
el.btnB2B.addEventListener("click", () => setMode("b2b"));

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    state.preset = chip.dataset.preset;
    renderGrid();
  });
});

el.categoryTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".cat-tab");
  if (!tab) return;
  el.categoryTabs.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("is-active"));
  tab.classList.add("is-active");
  state.category = tab.dataset.cat;
  renderGrid();
});

el.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderGrid();
});

el.productGrid.addEventListener("click", (e) => {
  const openBtn = e.target.closest("[data-open-product]");
  if (openBtn) {
    navigateTo("product", openBtn.dataset.openProduct);
    return;
  }

  const dec = e.target.closest(".step-dec");
  if (dec) {
    const item = CATALOG.find((c) => c.id === dec.dataset.id);
    if (!item) return;
    const nextQty = Math.max(getMinQty(item), (state.qtyMap[item.id] || 1) - 1);
    state.qtyMap[item.id] = nextQty;
    const key = `${state.mode}:${item.id}`;
    if (state.slip[key]) {
      state.slip[key].qty = nextQty;
      renderSlipPage();
    }
    renderGrid();
    return;
  }

  const inc = e.target.closest(".step-inc");
  if (inc) {
    const id = inc.dataset.id;
    const nextQty = (state.qtyMap[id] || 1) + 1;
    state.qtyMap[id] = nextQty;
    const key = `${state.mode}:${id}`;
    if (state.slip[key]) {
      state.slip[key].qty = nextQty;
      renderSlipPage();
    }
    renderGrid();
    return;
  }

  const add = e.target.closest("[data-add]");
  if (add) {
    toggleSlipItem(add.dataset.add);
  }
});

el.slipItemsList.addEventListener("click", (e) => {
  const decKey = e.target.dataset.slipDec;
  if (decKey && state.slip[decKey]) {
    const entry = state.slip[decKey];
    const item = CATALOG.find((c) => c.id === entry.id);
    const minQ = item ? getMinQty(item, entry.mode) : 1;
    entry.qty = Math.max(minQ, entry.qty - 1);
    state.qtyMap[entry.id] = entry.qty;
    renderGrid();
    renderSlipPage();
    return;
  }

  const incKey = e.target.dataset.slipInc;
  if (incKey && state.slip[incKey]) {
    const entry = state.slip[incKey];
    entry.qty += 1;
    state.qtyMap[entry.id] = entry.qty;
    renderGrid();
    renderSlipPage();
    return;
  }

  const rmKey = e.target.dataset.slipRm;
  if (rmKey && state.slip[rmKey]) {
    delete state.slip[rmKey];
    renderGrid();
    renderSlipPage();
  }
});

el.clearAllSlipBtn.addEventListener("click", () => {
  Object.keys(state.slip).forEach((k) => {
    if (k.startsWith(`${state.mode}:`)) delete state.slip[k];
  });
  el.ticketPreviewBox.hidden = true;
  renderGrid();
  renderSlipPage();
});

el.copyTicketBtn.addEventListener("click", async () => {
  if (!activeSlipEntries().length) return;
  const txt = buildTicketText();
  el.ticketPreviewText.textContent = txt;
  el.ticketPreviewBox.hidden = false;
  try {
    await navigator.clipboard.writeText(txt);
    el.ticketStatus.textContent = "COPIED";
  } catch {
    el.ticketStatus.textContent = "PREVIEW READY";
  }
});

el.slipDispatchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!activeSlipEntries().length || isSubmittingSlip) return;

  isSubmittingSlip = true;
  if (el.dispatchSubmitBtn) el.dispatchSubmitBtn.disabled = true;
  el.ticketStatus.textContent = "LOGGING...";

  const slipData = getSlipData();
  const logged = await logSlipToSheet(slipData);
  const slipId = logged && logged.ok ? logged.slip_id : null;

  const txt = buildTicketText(slipId);
  el.ticketPreviewText.textContent = txt;
  el.ticketPreviewBox.hidden = false;
  el.ticketStatus.textContent = slipId ? `LOGGED (${slipId})` : "SHEET LOG FAILED";

  const url = `https://wa.me/${DREAMS_WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`;
  window.open(url, "_blank", "noopener,noreferrer");

  isSubmittingSlip = false;
  if (el.dispatchSubmitBtn) el.dispatchSubmitBtn.disabled = false;
});

window.addEventListener(
  "scroll",
  () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    el.scrollRule.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  },
  { passive: true }
);

initQuantities();
renderGrid();
renderSlipPage();
syncCatalogFromSheet();