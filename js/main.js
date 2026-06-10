/* ============================================================
   Double Divots — interactions
   Cart (localStorage), quick view, filters, scroll reveals,
   animated counters, mobile nav, newsletter.
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- Cart state ---------- */
  const CART_KEY = "dd_cart_v1";
  const FREE_SHIP_THRESHOLD = 75;

  let cart = loadCart();

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function cartCount() {
    return cart.reduce((n, item) => n + item.qty, 0);
  }

  function cartSubtotal() {
    return cart.reduce((sum, item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return p ? sum + p.price * item.qty : sum;
    }, 0);
  }

  function addToCart(id, qty = 1) {
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.qty += qty;
    else cart.push({ id, qty });
    saveCart();
    renderCart();
    bumpCount();
    const p = PRODUCTS.find((x) => x.id === id);
    showToast(`<em>✓</em> ${p ? p.name : "Item"} added to bag`);
  }

  function setQty(id, qty) {
    const item = cart.find((x) => x.id === id);
    if (!item) return;
    item.qty = qty;
    if (item.qty <= 0) cart = cart.filter((x) => x.id !== id);
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    cart = cart.filter((x) => x.id !== id);
    saveCart();
    renderCart();
  }

  /* ---------- Cart UI ---------- */
  const cartDrawer = $("#cartDrawer");
  const cartOverlay = $("#cartOverlay");
  const cartItemsEl = $("#cartItems");

  function renderCart() {
    const count = cartCount();
    $("#cartCount").textContent = count;
    $("#cartDrawerCount").textContent = count ? `(${count})` : "";
    $("#cartSubtotal").textContent = formatPrice(cartSubtotal());

    // free shipping progress
    const subtotal = cartSubtotal();
    const fill = $("#shipFill");
    const msg = $("#shipMsg");
    const pct = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
    fill.style.width = pct + "%";
    if (subtotal >= FREE_SHIP_THRESHOLD) {
      msg.innerHTML = "🎉 You've unlocked <strong>free shipping</strong>!";
    } else {
      msg.innerHTML = `You're <strong>${formatPrice(FREE_SHIP_THRESHOLD - subtotal)}</strong> away from free shipping`;
    }

    if (!cart.length) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p>Your bag is empty</p>
          <span>Nothing in the bag but excuses.</span>
          <a href="shop.html" class="btn btn--primary">Start Shopping</a>
        </div>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return "";
        return `
        <div class="cart-item" data-id="${p.id}">
          <div class="cart-item__thumb" style="--ci-bg:${p.bg}">${productArt(p)}</div>
          <div>
            <div class="cart-item__name">${p.name}</div>
            <div class="cart-item__price">${formatPrice(p.price)}</div>
            <div class="cart-item__qty">
              <button data-action="dec" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-action="inc" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <div class="cart-item__total">${formatPrice(p.price * item.qty)}</div>
            <button class="cart-item__remove" data-action="remove">Remove</button>
          </div>
        </div>`;
      })
      .join("");
  }

  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.closest(".cart-item").dataset.id;
    const item = cart.find((x) => x.id === id);
    if (!item) return;
    if (btn.dataset.action === "inc") setQty(id, item.qty + 1);
    if (btn.dataset.action === "dec") setQty(id, item.qty - 1);
    if (btn.dataset.action === "remove") removeFromCart(id);
  });

  function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  $("#checkoutBtn").addEventListener("click", () => {
    if (!cart.length) {
      showToast("Your bag is empty — add something first ⛳");
      return;
    }
    showToast("<em>✓</em> Demo store — checkout coming soon!");
  });

  function bumpCount() {
    const el = $("#cartCount");
    el.classList.remove("bump");
    void el.offsetWidth; // restart animation
    el.classList.add("bump");
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(html) {
    const toast = $("#toast");
    toast.innerHTML = html;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------- Product cards ---------- */
  function productCardHTML(p) {
    const tagClass = p.tag === "New" ? "product-card__tag product-card__tag--new" : "product-card__tag";
    return `
    <article class="product-card reveal-up" data-id="${p.id}" data-category="${p.category}">
      <div class="product-card__media" style="--p-bg:${p.bg}" data-quickview>
        ${p.tag ? `<span class="${tagClass}">${p.tag}</span>` : ""}
        ${productArt(p)}
        <button class="product-card__quick" data-quickview>Quick View</button>
      </div>
      <div class="product-card__info">
        <div>
          <div class="product-card__name">${p.name}</div>
          <div class="product-card__price">${formatPrice(p.price)}</div>
        </div>
        <button class="product-card__add" data-add aria-label="Add ${p.name} to bag">+</button>
      </div>
    </article>`;
  }

  function bindProductGrid(grid) {
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      if (e.target.closest("[data-add]")) {
        addToCart(card.dataset.id);
      } else if (e.target.closest("[data-quickview]")) {
        openQuickView(card.dataset.id);
      }
    });
  }

  const featuredGrid = $("#featuredGrid");
  if (featuredGrid) {
    const featured = PRODUCTS.filter((p) => p.tag === "Best Seller" || p.tag === "New").slice(0, 4);
    featuredGrid.innerHTML = featured.map(productCardHTML).join("");
    bindProductGrid(featuredGrid);
  }

  const shopGrid = $("#shopGrid");
  if (shopGrid) {
    shopGrid.innerHTML = PRODUCTS.map(productCardHTML).join("");
    bindProductGrid(shopGrid);
  }

  /* ---------- Filters (shop page) ---------- */
  const filters = $("#filters");
  if (filters && shopGrid) {
    function applyFilter(cat) {
      $$(".filter-pill", filters).forEach((b) => b.classList.toggle("active", b.dataset.filter === cat));
      $$(".product-card", shopGrid).forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("filter-hide", !show);
      });
    }

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (btn) applyFilter(btn.dataset.filter);
    });

    // deep links: shop.html#tops etc.
    function filterFromHash() {
      const cat = location.hash.replace("#", "");
      if (["tops", "headwear", "bottoms", "accessories"].includes(cat)) applyFilter(cat);
    }
    filterFromHash();
    window.addEventListener("hashchange", filterFromHash);

    $$("[data-filter-link]").forEach((link) => {
      link.addEventListener("click", () => applyFilter(link.dataset.filterLink));
    });
  }

  /* ---------- Quick view ---------- */
  const modalOverlay = $("#modalOverlay");
  const modal = $("#quickViewModal");

  function openQuickView(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const sizes = p.category === "headwear" || p.category === "accessories"
      ? ["OS"]
      : ["S", "M", "L", "XL", "2XL"];
    modal.innerHTML = `
      <div class="modal__grid">
        <div class="modal__media" style="--m-bg:${p.bg}">${productArt(p)}</div>
        <div class="modal__body">
          <button class="modal__close" aria-label="Close">✕</button>
          ${p.tag ? `<span class="modal__tag">${p.tag}</span>` : ""}
          <h3 class="modal__name">${p.name}</h3>
          <div class="modal__price">${formatPrice(p.price)}</div>
          <p class="modal__blurb">${p.blurb}</p>
          <div class="modal__sizes">
            ${sizes.map((s, i) => `<button class="size-pill${i === (sizes.length > 1 ? 1 : 0) ? " selected" : ""}">${s}</button>`).join("")}
          </div>
          <div class="modal__actions">
            <button class="btn btn--primary btn--full" data-modal-add>Add To Bag — ${formatPrice(p.price)} <span class="btn__arrow">→</span></button>
          </div>
        </div>
      </div>`;
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";

    $(".modal__close", modal).addEventListener("click", closeQuickView);
    $("[data-modal-add]", modal).addEventListener("click", () => {
      addToCart(p.id);
      closeQuickView();
      openCart();
    });
    $$(".size-pill", modal).forEach((pill) => {
      pill.addEventListener("click", () => {
        $$(".size-pill", modal).forEach((x) => x.classList.remove("selected"));
        pill.classList.add("selected");
      });
    });
  }

  function closeQuickView() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeQuickView();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeQuickView();
      closeCart();
    }
  });

  /* ---------- Scroll reveals ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${(i % 4) * 0.08}s`;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal-up").forEach((el) => revealObserver.observe(el));

  /* ---------- Animated counters ---------- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const dur = 1400;
        const start = performance.now();
        (function tick(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased);
          if (t < 1) requestAnimationFrame(tick);
        })(start);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));

  /* ---------- Header shadow on scroll ---------- */
  const header = $("#header");
  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-scrolled", window.scrollY > 8),
    { passive: true }
  );

  /* ---------- Mobile nav ---------- */
  const burger = $("#navBurger");
  const mobileMenu = $("#mobileMenu");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });
  mobileMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      burger.classList.remove("open");
      mobileMenu.classList.remove("open");
    }
  });

  /* ---------- Newsletter ---------- */
  const newsletterForm = $("#newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      newsletterForm.style.display = "none";
      $("#newsletterSuccess").classList.add("show");
    });
  }

  /* ---------- Init ---------- */
  renderCart();
})();
