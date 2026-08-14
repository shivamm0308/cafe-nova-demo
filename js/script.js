/* =========================================================
   CAFÉ NOVA — SCRIPT.JS
   Organized into small, focused init functions.
   All functions guard against missing elements so the page
   never throws console errors if a section is removed later.
   ========================================================= */

/* ---------------------------------------------------------
   FREELANCE CONFIG
   Change these values to re-use this template for any client.
   --------------------------------------------------------- */
const CAFE_CONFIG = {
  businessName: "Café Nova",
  // WhatsApp number in international format, no "+" and no spaces.
  // 👉 REPLACE THIS WITH THE REAL CLIENT NUMBER BEFORE GOING LIVE.
  whatsappNumber: "919876543210",
  defaultWhatsAppMessage: "Hello Café Nova, I would like to know more about your menu.",
  phone: "+91 98765 43210",
  email: "hello@cafenova.demo",
  address: "123 Hazratganj, Lucknow, Uttar Pradesh",
  fallbackImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
};

/* ---------------------------------------------------------
   MENU DATA
   The whole "Our Menu" section is generated from this array,
   so adding, removing or re-pricing an item only needs a
   change here — no HTML editing required.
   Categories must be one of: coffee | food | desserts | drinks
   --------------------------------------------------------- */
const menuData = [
  // ---- COFFEE ----
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "coffee",
    price: "₹149",
    desc: "Double espresso, steamed milk and a velvety layer of microfoam.",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "espresso",
    name: "Espresso",
    category: "coffee",
    price: "₹99",
    desc: "A bold, concentrated shot pulled from freshly ground beans.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "latte",
    name: "Latte",
    category: "coffee",
    price: "₹159",
    desc: "Smooth espresso balanced with generous steamed milk.",
    img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    category: "coffee",
    price: "₹169",
    desc: "Chilled coffee blended with milk and ice, topped with froth.",
    img: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=500&q=80",
  },

  // ---- FOOD ----
  {
    id: "cafe-burger",
    name: "Café Burger",
    category: "food",
    price: "₹199",
    desc: "Grilled patty, melted cheese and house sauce in a toasted bun.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "veg-sandwich",
    name: "Veg Sandwich",
    category: "food",
    price: "₹149",
    desc: "Grilled bread layered with fresh vegetables and mint chutney.",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "cheese-pizza",
    name: "Cheese Pizza",
    category: "food",
    price: "₹249",
    desc: "Wood-fired base loaded with mozzarella and herbs.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "pasta-alfredo",
    name: "Pasta Alfredo",
    category: "food",
    price: "₹229",
    desc: "Creamy white sauce pasta tossed with herbs and parmesan.",
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80",
  },

  // ---- DESSERTS ----
  {
    id: "chocolate-cake",
    name: "Chocolate Cake",
    category: "desserts",
    price: "₹129",
    desc: "Layered dark chocolate sponge with a silky ganache finish.",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "brownie",
    name: "Brownie",
    category: "desserts",
    price: "₹119",
    desc: "Fudgy, rich chocolate brownie served warm.",
    img: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "cheesecake",
    name: "Cheesecake",
    category: "desserts",
    price: "₹179",
    desc: "Creamy baked cheesecake on a buttery biscuit base.",
    img: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?auto=format&fit=crop&w=500&q=80",
  },

  // ---- DRINKS ----
  {
    id: "fresh-lime",
    name: "Fresh Lime",
    category: "drinks",
    price: "₹99",
    desc: "Refreshing lime juice, sweet or salted, served chilled.",
    img: "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "iced-tea",
    name: "Iced Tea",
    category: "drinks",
    price: "₹109",
    desc: "Chilled brewed tea with a hint of citrus.",
    img: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "mango-smoothie",
    name: "Mango Smoothie",
    category: "drinks",
    price: "₹159",
    desc: "Thick and creamy smoothie made with real mango.",
    img: "https://images.unsplash.com/photo-1553530666-ba11a90bb0ae?auto=format&fit=crop&w=500&q=80",
  },
];

/* ---------------------------------------------------------
   1. MOBILE NAVIGATION
   --------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const panel = document.getElementById("mobileNav");
  const backdrop = document.getElementById("mobileNavBackdrop");
  if (!toggle || !panel || !backdrop) return;

  function openMenu() {
    panel.classList.add("is-open");
    backdrop.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    panel.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  toggle.addEventListener("click", () => {
    const isOpen = panel.classList.contains("is-open");
    isOpen ? closeMenu() : openMenu();
  });

  backdrop.addEventListener("click", closeMenu);

  panel.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) closeMenu();
  });
}

/* ---------------------------------------------------------
   2. STICKY NAVBAR (style change on scroll)
   --------------------------------------------------------- */
function initStickyNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  }

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });
}

/* ---------------------------------------------------------
   3. SMOOTH SCROLL + ACTIVE NAV STATE
   --------------------------------------------------------- */
function initSmoothScrollAndActiveNav() {
  const navbar = document.getElementById("navbar");
  const navHeight = navbar ? navbar.offsetHeight : 80;

  // Smooth scroll for every in-page link marked with data-nav
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#" || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - (navHeight - 4);
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // Highlight the current section in the desktop nav
  const sectionIds = ["home", "about", "menu", "gallery", "contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active-link", isMatch);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: `-${navHeight + 20}px 0px -60% 0px`, threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   4. DYNAMIC MENU RENDERING + FILTERING
   --------------------------------------------------------- */
function buildMenuCard(item) {
  const article = document.createElement("article");
  article.className = "menu-card";
  article.dataset.category = item.category;

  article.innerHTML = `
    <div class="menu-card__media">
      <img loading="lazy" src="${item.img}" alt="${item.name}" />
    </div>
    <div class="menu-card__body">
      <div class="menu-card__top">
        <h3>${item.name}</h3>
        <span class="price">${item.price}</span>
      </div>
      <p class="menu-card__desc">${item.desc}</p>
      <div class="menu-card__footer">
        <span class="menu-card__tag">${item.category}</span>
        <button type="button" class="btn btn--sm btn--outline order-btn" data-item="${item.name}" data-price="${item.price}">
          Order
        </button>
      </div>
    </div>
  `;
  return article;
}

function initMenuFilter() {
  const grid = document.getElementById("menuGrid");
  const filters = document.getElementById("menuFilters");
  if (!grid) return;

  // Render every item once
  const fragment = document.createDocumentFragment();
  menuData.forEach((item) => fragment.appendChild(buildMenuCard(item)));
  grid.appendChild(fragment);

  // Let other init functions (WhatsApp, image fallback) pick up the new cards
  document.dispatchEvent(new CustomEvent("menu:rendered"));

  if (!filters) return;
  const buttons = Array.from(filters.querySelectorAll(".filter-btn"));
  const cards = Array.from(grid.querySelectorAll(".menu-card"));

  function applyFilter(category) {
    let visibleCount = 0;
    cards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        visibleCount += 1;
        card.classList.remove("is-filtering");
        // restart the animation on every filter change
        void card.offsetWidth;
        card.classList.add("is-filtering");
      }
    });

    let emptyMsg = grid.querySelector(".menu__empty");
    if (visibleCount === 0) {
      if (!emptyMsg) {
        emptyMsg = document.createElement("p");
        emptyMsg.className = "menu__empty";
        emptyMsg.textContent = "No items found in this category yet.";
        grid.appendChild(emptyMsg);
      }
    } else if (emptyMsg) {
      emptyMsg.remove();
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      applyFilter(btn.dataset.filter);
    });
  });

  applyFilter("all");
}

/* ---------------------------------------------------------
   5. GALLERY LIGHTBOX (vanilla JS, no external library)
   --------------------------------------------------------- */
function initGalleryLightbox() {
  const galleryGrid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  if (!galleryGrid || !lightbox || !lightboxImg || !closeBtn || !prevBtn || !nextBtn) return;

  const items = Array.from(galleryGrid.querySelectorAll(".gallery-item"));
  if (!items.length) return;

  const images = items.map((item) => {
    const img = item.querySelector("img");
    return { src: img ? img.src : "", alt: img ? img.alt : "" };
  });

  let currentIndex = 0;
  let lastFocused = null;

  function show(index) {
    currentIndex = (index + images.length) % images.length;
    const { src, alt } = images[currentIndex];
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    if (lightboxCaption) lightboxCaption.textContent = alt;
  }

  function open(index) {
    lastFocused = document.activeElement;
    show(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  items.forEach((item, index) => {
    item.addEventListener("click", () => open(index));
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => show(currentIndex - 1));
  nextBtn.addEventListener("click", () => show(currentIndex + 1));

  // Click outside the figure closes the lightbox
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(currentIndex + 1);
    if (e.key === "ArrowLeft") show(currentIndex - 1);
  });
}

/* ---------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS
   --------------------------------------------------------- */
function initScrollAnimations() {
  // Hero elements animate in as soon as the page loads
  const hero = document.querySelector(".hero");
  if (hero) requestAnimationFrame(() => hero.classList.add("is-loaded"));

  const revealEls = Array.from(document.querySelectorAll(".reveal")).filter(
    (el) => !el.closest(".hero")
  );
  if (!revealEls.length) return;

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   7. BACK TO TOP BUTTON
   --------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  function update() {
    const past = window.scrollY > 480;
    if (past) {
      btn.hidden = false;
      requestAnimationFrame(() => btn.classList.add("is-visible"));
    } else {
      btn.classList.remove("is-visible");
      btn.hidden = true;
    }
  }

  update();
  window.addEventListener("scroll", update, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   8. WHATSAPP CTA BUTTONS
   (floating button, "Order Now" CTAs, and per-item order buttons)
   --------------------------------------------------------- */
function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encoded}`;
}

function initWhatsAppButtons() {
  // Floating button + any generic "whatsapp-btn" elements (final CTA button)
  document.querySelectorAll(".whatsapp-btn").forEach((el) => {
    const message = el.dataset.message || CAFE_CONFIG.defaultWhatsAppMessage;
    const link = buildWhatsAppLink(message);

    if (el.tagName === "A") {
      el.setAttribute("href", link);
    } else {
      el.addEventListener("click", () => window.open(link, "_blank", "noopener,noreferrer"));
    }
  });

  // Per-item "Order" buttons (specials + menu cards)
  function wireOrderButtons() {
    document.querySelectorAll(".order-btn").forEach((btn) => {
      if (btn.dataset.wired === "true") return; // avoid double-binding on re-render
      btn.dataset.wired = "true";
      btn.addEventListener("click", () => {
        const item = btn.dataset.item || "an item";
        const price = btn.dataset.price ? ` (${btn.dataset.price})` : "";
        const message = `Hello ${CAFE_CONFIG.businessName}, I would like to order: ${item}${price}.`;
        window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
      });
    });
  }

  wireOrderButtons();
  // Menu order buttons are created dynamically — wire them once they exist too
  document.addEventListener("menu:rendered", wireOrderButtons);
}

/* ---------------------------------------------------------
   9. CONTACT FORM VALIDATION (client-side only, no backend)
   --------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const successMsg = document.getElementById("formSuccess");
  const fields = {
    "cf-name": (value) => (value.trim().length > 0 ? "" : "Please enter your name."),
    "cf-email": (value) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(value.trim()) ? "" : "Please enter a valid email address.";
    },
    "cf-message": (value) => (value.trim().length > 0 ? "" : "Please enter a message."),
  };

  function showError(id, message) {
    const input = document.getElementById(id);
    const errorEl = form.querySelector(`[data-error-for="${id}"]`);
    const row = input ? input.closest(".form-row") : null;
    if (errorEl) errorEl.textContent = message;
    if (row) row.classList.toggle("has-error", Boolean(message));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (successMsg) successMsg.hidden = true;

    let isValid = true;
    Object.entries(fields).forEach(([id, validate]) => {
      const input = document.getElementById(id);
      if (!input) return;
      const error = validate(input.value);
      showError(id, error);
      if (error) isValid = false;
    });

    if (!isValid) return;

    // No backend in this demo — simulate a successful submission.
    // 👉 Connect this to a real endpoint / email service for production use.
    if (successMsg) successMsg.hidden = false;
    form.reset();
    Object.keys(fields).forEach((id) => showError(id, ""));
  });
}

/* ---------------------------------------------------------
   10. IMAGE FALLBACK SAFETY NET
   If a hotlinked demo image ever fails to load, swap it for
   the hero image rather than showing a broken icon.
   --------------------------------------------------------- */
function initImageFallback() {
  function wire(img) {
    if (img.dataset.fallbackWired === "true") return;
    img.dataset.fallbackWired = "true";
    img.addEventListener("error", function onError() {
      if (this.src === CAFE_CONFIG.fallbackImage) return;
      this.src = CAFE_CONFIG.fallbackImage;
    });
  }

  document.querySelectorAll("img").forEach(wire);
  document.addEventListener("menu:rendered", () => {
    document.querySelectorAll("#menuGrid img").forEach(wire);
  });
}

/* ---------------------------------------------------------
   INIT
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initStickyNavbar();
  initSmoothScrollAndActiveNav();
  initMenuFilter();
  initGalleryLightbox();
  initScrollAnimations();
  initBackToTop();
  initWhatsAppButtons();
  initContactForm();
  initImageFallback();
});
