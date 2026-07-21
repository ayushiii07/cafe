/**
 * ARTISANAL HEARTH - Interactive Client Script
 * ============================================
 * Contains complete features for:
 * 1. Mobile navigation drawer toggle.
 * 2. Real-time Café status check ("Open Now" / "Closed" indicator).
 * 3. Dynamic food & drink menu filtering with smooth fade animations.
 * 4. Micro-interaction effects on hover.
 * 5. Multi-field table reservation / messaging form with positive feedback states.
 * 
 * Easy Customization: All content data is organized into clean objects 
 * so owners can update prices, names, and contact detail parameters easily.
 */

// 1. Core Café Configuration & Contact Parameters
const CAFE_CONFIG = {
  phone: "+15552782233", // Becomes tel: link
  whatsapp: "15551234567", // Becomes wa.me link destination
  whatsappPreset: "Hi Artisanal Hearth! I would like to inquire about your special reserve coffee or reserve a cozy table.",
  openingHour: 7, // 7:00 AM (24-hour clock)
  closingHour: 21, // 9:00 PM (24-hour clock)
};

// 2. Curated Menu Data Array (Easily extensible)
const MENU_ITEMS = [
  {
    id: "sig-espresso",
    title: "Signature Espresso",
    price: "$4.50",
    category: "espresso",
    description: "Rich, velvety double shot brewed from single-origin Colombian beans. Bold body with notes of dark cacao and caramelized orange.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByUHA9W2pKSq46TcMOtCwQVXLI5JSnDFrkVzbYzXpbhk-3fKFxk-soCgEWk3V4cI5PaRS1Y7SXHYWWNrDnTUTDHCY2R7GtRGcE49cn_VJN0MZztnw87MJ2l1Uf3aE7BKuIsDzNkfK0WOuiMFQCNyFMP3G-Vw8Zz7Zw2pl6Tii1Y1WszBbb0fcUjwXeX3C_Igof0bwBbvtKbd-vZuoGQSGVX0kviT2kIi0YSrQP6IebxjCWsA8k0zKW9A",
    badges: ["Origin Selected", "Vegan Option"]
  },
  {
    id: "velvet-latte",
    title: "Velvet Latte",
    price: "$5.50",
    category: "lattes",
    description: "Espresso combined with ultra-fine, silky micro-foam. Naturally sweetened with organic orange blossom honey and bourbon vanilla.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAs9934HrJoiWvhVYOQTHgvWX39ZFI1HGNmCu0r1exnQOWV1oRm5oDmC4AqXqwo4SxQHfXchUVN_X3OM6c7Tg1Him1efWPcETjY-fl3DBSqYUrLwOlwqoF3Al7iX9b3ljVflipIcJZ1-oprMOByerT7zZqvtEeHvXgQASv7HyJMf1NaeuG6VUMd94pvOB_yn1Og8s-RD65cPKyXwdzT2au7CaI5lfVXdTzH_hPzNUhlyQSa8svCgTnLg",
    badges: ["House Favorite"]
  },
  {
    id: "croissant",
    title: "Artisan Croissant",
    price: "$4.00",
    category: "pastries",
    description: "Award-winning French-style pastry crafted with layered Normandy butter, resulting in unmatched flaky lightness and a golden crust.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHrhhxAp6NaYUAnvvTAIjDDwqJMh_u_2_PcAg7mSIqZJp8hld-YT7AYE94AVrIYJH3BjAZFVf9ma0wxD0nJ-OZKsAzoCVQ03lF-_LwU5mVsYWqHrIy-pxsRWblIPYLktRBAfalU05xeQRaMMu_2KsJ4-SVR1yF0ZTi5MsEQVgeXkz2MLO-Oui80oAjBAo_QfDJC3AIClMM9X7HIu9vaONpdSsdHOSTrKfFhcJkLxXo4XWJpm7iJLWqkQ",
    badges: ["Baked Daily"]
  },
  {
    id: "pour-over",
    title: "Single-Origin Pour Over",
    price: "$6.00",
    category: "espresso",
    description: "Slow-drip extraction highlighting seasonal fruit notes, high clarity, and light roast characteristics from Ethiopian Yirgacheffe micro-lots.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4VmT5ce0q5klkDQP4uooUQi9ybpl2pbyN4hA4zCJSjZOJt3_-OoDA73yIGKdPhZw2Kyw3cj0RrwfxrkSVpSqKe1WS-KgNX_9aCnq6A2vQjYQ63p3tsZjdcLhjXW-hzmviLVrSMpQtZQ0O20HMShhYgLzyUk76V5BLTRs_xuuAoZraf1yyn1UOk7me8VGcYKbd3zg0jdFprLSKpPSxOhVDWVUbfrVNm4kZfDW2QoNMkinvJPQGw7O8-Q",
    badges: ["Custom Profile"]
  },
  {
    id: "cardamom-rose-latte",
    title: "Cardamom Rose Latte",
    price: "$5.75",
    category: "lattes",
    description: "Freshly ground green cardamom infusion paired with delicate culinary-grade rose water, espresso, and organic whole milk.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzM18gWZ_zYHOmUqGYCcocGFXOwMvU204Qj6qaZm6KHRHEZoo82PMqV1mK36v21ndPwvXCRcN6uww1G30QxYfgT2yqTbLRS5Ntb47G2TCkJKgXmirdLW6ptG6z5AKUf7GvKWZZs1lv65BmgkD_QklB4OVv-p9NVtup8H5TEtT793UMc6G0MC2Ng5-3yYXokUh8GCRahI8RVur7zubYc4APPWNQrMHGo6wfChFgPwb43FzBsPQp4-cnjw",
    badges: ["Unique Seasonal"]
  },
  {
    id: "matcha-ceremony",
    title: "Uji Matcha Ceremonial",
    price: "$6.50",
    category: "teas",
    description: "Ceremonial-grade Japanese matcha whisked traditionally, served with stone-ground oat milk and an optional splash of maple.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAs9934HrJoiWvhVYOQTHgvWX39ZFI1HGNmCu0r1exnQOWV1oRm5oDmC4AqXqwo4SxQHfXchUVN_X3OM6c7Tg1Him1efWPcETjY-fl3DBSqYUrLwOlwqoF3Al7iX9b3ljVflipIcJZ1-oprMOByerT7zZqvtEeHvXgQASv7HyJMf1NaeuG6VUMd94pvOB_yn1Og8s-RD65cPKyXwdzT2au7CaI5lfVXdTzH_hPzNUhlyQSa8svCgTnLg",
    badges: ["Stone Ground"]
  },
  {
    id: "pastry-assortment",
    title: "Seasonal Fruit Galette",
    price: "$5.00",
    category: "pastries",
    description: "Rustic butter crust filled with seasonal stone fruits, raw local honey, and topped with a light vanilla glaze.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHwFQ8UfzMT8z4ZvMsD2kOobWXLQtmCD-in7JHG0H_LiZ5JaEQkDhE2bn4IyMvsbON2ODNgSiiq1C87p4YYGYKlbJuutOluimkkikFS7n3RKBB58b1EuDEE5ci38te_d6ehOJFFl3inH0iV9aFvfMt6BAO-gfPa7h8M0JQBP0ap8YWKV_3qVs5RUETfYTVg8Ckd7h-9FxOFutNOhXLTDzlgac_04SavJqt-vy67bcJelyRuk3s0JyajA",
    badges: ["Fresh Fruit"]
  }
];

// Wait for DOM content to finish parsing
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCafeHoursCheck();
  renderMenu("all");
  initMenuFilters();
  initContactForm();
  initScrollAnimations();
  setupDynamicCTALinks();
});

/**
 * A. Setup Dynamic Contact Links
 * Dynamically binds our preconfigured tel: and whatsapp prefilled strings to all active tags
 */
function setupDynamicCTALinks() {
  const telElements = document.querySelectorAll('.dynamic-tel-link');
  const whatsappElements = document.querySelectorAll('.dynamic-whatsapp-link');

  telElements.forEach(el => {
    el.setAttribute('href', `tel:${CAFE_CONFIG.phone}`);
  });

  // Construct pre-filled WhatsApp link safely with URL parameters
  const encodedMsg = encodeURIComponent(CAFE_CONFIG.whatsappPreset);
  const whatsappUrl = `https://wa.me/${CAFE_CONFIG.whatsapp}?text=${encodedMsg}`;

  whatsappElements.forEach(el => {
    el.setAttribute('href', whatsappUrl);
  });
}

/**
 * B. Initialize Mobile Navigation Drawer Open/Close
 */
function initMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-menu-close");
  const navDrawer = document.getElementById("mobile-nav-drawer");
  const backdrop = document.getElementById("mobile-nav-backdrop");
  const navLinks = document.querySelectorAll(".mobile-nav-link");

  if (!menuBtn || !navDrawer) return;

  function toggleDrawer(isOpen) {
    if (isOpen) {
      navDrawer.classList.remove("translate-x-full");
      backdrop.classList.remove("hidden", "opacity-0");
      backdrop.classList.add("opacity-100");
      document.body.classList.add("overflow-hidden");
    } else {
      navDrawer.classList.add("translate-x-full");
      backdrop.classList.remove("opacity-100");
      backdrop.classList.add("opacity-0");
      document.body.classList.remove("overflow-hidden");
      setTimeout(() => {
        if (navDrawer.classList.contains("translate-x-full")) {
          backdrop.classList.add("hidden");
        }
      }, 300);
    }
  }

  menuBtn.addEventListener("click", () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));

  navLinks.forEach(link => {
    link.addEventListener("click", () => toggleDrawer(false));
  });
}

/**
 * C. Real-Time Café Opening Hours Status Banner
 * Evaluates against configuration, updating the badge dynamically
 */
function initCafeHoursCheck() {
  const statusBadge = document.getElementById("live-status-badge");
  const statusIndicator = document.getElementById("live-status-indicator");
  const statusText = document.getElementById("live-status-text");

  if (!statusBadge) return;

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= CAFE_CONFIG.openingHour && currentHour < CAFE_CONFIG.closingHour;

  if (isOpen) {
    statusIndicator.className = "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse";
    statusText.textContent = "Open Now";
    statusBadge.className = "inline-flex items-center gap-2 bg-emerald-100/85 text-emerald-800 border border-emerald-200/50 px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm";
  } else {
    statusIndicator.className = "w-2.5 h-2.5 rounded-full bg-amber-500";
    statusText.textContent = "Closed • Opens at 7:00 AM";
    statusBadge.className = "inline-flex items-center gap-2 bg-amber-100/85 text-amber-800 border border-amber-200/50 px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm";
  }
}

/**
 * D. Render Menu Items in HTML
 * @param {string} filterCategory - category key or 'all'
 */
function renderMenu(filterCategory = "all") {
  const menuGrid = document.getElementById("menu-items-grid");
  if (!menuGrid) return;

  // Clear current items with a soft transition setup
  menuGrid.innerHTML = "";

  const filtered = filterCategory === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filterCategory);

  filtered.forEach((item, index) => {
    // Generate markup for tags
    const badgesHtml = item.badges
      ? item.badges.map(badge => `
          <span class="bg-primary/5 text-primary text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
            ${badge}
          </span>
        `).join("")
      : "";

    // Build the visual Card structure
    const card = document.createElement("div");
    card.className = "bg-surface-container-low rounded-2xl p-6 lift-card border border-outline-variant/20 flex flex-col justify-between opacity-0 translate-y-4 transition-all duration-500";
    card.setAttribute("id", item.id);
    card.style.transitionDelay = `${index * 50}ms`;

    card.innerHTML = `
      <div>
        <div class="h-52 rounded-xl overflow-hidden mb-5 gallery-zoom-container relative bg-surface-container-high shadow-inner">
          <img 
            src="${item.image}" 
            alt="${item.title}" 
            class="w-full h-full object-cover gallery-zoom-image"
            loading="lazy"
          />
          <div class="absolute top-3 left-3 flex flex-wrap gap-1">
            ${badgesHtml}
          </div>
        </div>
        <div class="flex justify-between items-start gap-4 mb-3">
          <h4 class="font-serif text-headline-md text-primary font-bold leading-tight">${item.title}</h4>
          <span class="font-sans font-bold text-on-primary bg-primary px-3.5 py-1 rounded-full text-sm shrink-0 shadow-sm">
            ${item.price}
          </span>
        </div>
        <p class="font-sans text-on-surface-variant text-sm leading-relaxed mb-6">${item.description}</p>
      </div>
      <button onclick="triggerInquiry('${item.title}')" class="w-full bg-transparent hover:bg-primary text-primary hover:text-on-primary border border-primary/25 hover:border-transparent py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300">
        Inquire / Order
      </button>
    `;

    menuGrid.appendChild(card);

    // Trigger visual slide-up transition shortly after insertion
    setTimeout(() => {
      card.classList.remove("opacity-0", "translate-y-4");
    }, 100);
  });
}

/**
 * E. Menu Tabs Navigation Handler
 */
function initMenuFilters() {
  const tabContainer = document.getElementById("menu-tabs-container");
  if (!tabContainer) return;

  const tabButtons = tabContainer.querySelectorAll("button");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      // 1. Remove active styles from all buttons
      tabButtons.forEach(btn => {
        btn.className = "text-on-surface-variant px-6 py-2.5 rounded-full font-sans text-sm font-semibold whitespace-nowrap hover:bg-surface-variant/40 transition-all duration-300";
      });

      // 2. Set active style on clicked button
      button.className = "bg-primary text-on-primary px-6 py-2.5 rounded-full font-sans text-sm font-bold whitespace-nowrap shadow-md transition-all duration-300 scale-105";

      // 3. Render items matching selected filter
      const category = button.getAttribute("data-category");
      renderMenu(category);
    });
  });
}

/**
 * F. Smooth Scroll & View Intersect Animations
 */
function initScrollAnimations() {
  const sections = document.querySelectorAll(".animate-on-scroll");

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, observerOptions);

  sections.forEach(sec => {
    sec.classList.add("fade-in-section");
    observer.observe(sec);
  });
}

/**
 * G. Contact / Inquiry Form Handler (Interactive Client Simulation)
 */
function initContactForm() {
  const form = document.getElementById("cafe-inquiry-form");
  const successContainer = document.getElementById("form-success-container");
  const responseMsg = document.getElementById("success-msg");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Fetch form fields
    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const service = document.getElementById("form-service").value;
    const message = document.getElementById("form-message").value.trim();

    if (!name || !email || !message) {
      alert("Please enter all required fields so we can get in touch!");
      return;
    }

    // Toggle button state to show submitting action
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <span class="inline-block animate-spin mr-2">☕</span> Processing...
    `;
    submitBtn.disabled = true;

    // Simulate server request delay
    setTimeout(() => {
      // Clear form inputs
      form.reset();

      // Show customized success screen
      form.classList.add("hidden");
      successContainer.classList.remove("hidden");
      
      responseMsg.innerHTML = `
        Thank you, <strong class="text-primary font-bold">${name}</strong>! We've received your request for <strong>${service}</strong>. 
        A coordinator from Artisanal Hearth will reply to <em>${email}</em> or call you within the next hour.
      `;

      // Restore submit button
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });

  // Reset button on the success pane
  const resetBtn = document.getElementById("form-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      successContainer.classList.add("hidden");
      form.classList.remove("hidden");
    });
  }
}

/**
 * H. Quick Action Inquiry Helper
 * Places chosen item directly in contact message to save user typing time
 * @param {string} itemName - name of the clicked menu item
 */
window.triggerInquiry = function(itemName) {
  const inquirySection = document.getElementById("contact-section");
  const msgField = document.getElementById("form-message");
  const serviceDropdown = document.getElementById("form-service");

  if (inquirySection && msgField) {
    // Scroll to section smoothly
    inquirySection.scrollIntoView({ behavior: "smooth" });

    // Set dropdown to Menu Inquiries
    if (serviceDropdown) {
      serviceDropdown.value = "Menu Question";
    }

    // Set prefilled text
    msgField.value = `Hi Artisanal Hearth team! I'm interested in trying out your "${itemName}" and would love to know more or place an order.`;
    msgField.focus();
  }
};
