/**
 * Hotel Royal Hills, Vasai — Shared UI, Booking Link & Contact Helpers
 */
(function () {
  window.HRH = {
    getSettings() {
      return { ...window.HOTEL_CONFIG.defaultSettings };
    },

    buildBookingUrl(opts) {
      const cfg = window.HOTEL_CONFIG;
      if (!opts) return cfg.BOOKING_URL;
      const params = new URLSearchParams({
        roomId: cfg.BOOKING_ROOM_ID,
        checkIn: opts.checkIn || "2026-12-13",
        nights: String(opts.nights || 1),
        adults: String(opts.adults || 2),
        child: String(opts.child || 0),
        ghaRef: cfg.BOOKING_GHA_REF
      });
      return `${cfg.BOOKING_BASE_URL}?${params.toString()}`;
    },

    cleanDigits(num) {
      return String(num || "").replace(/[^\d+]/g, "");
    },

    waDigits(num) {
      return String(num || "").replace(/\D/g, "");
    },

    showToast(message) {
      let toast = document.getElementById("hrh-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "hrh-toast";
        toast.className = "toast";
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.remove("show"), 4200);
    },

    applySettingsToDOM(settings) {
      document.querySelectorAll("[data-hotel-address]").forEach((el) => {
        el.textContent = settings.address || window.HOTEL_CONFIG.defaultSettings.address;
      });

      document.querySelectorAll('[data-action="call-hotel"]').forEach((btn) => {
        btn.onclick = (e) => {
          e.preventDefault();
          const phone = this.cleanDigits(settings.phone);
          if (!phone) {
            this.showToast("Hotel phone number has not been added yet.");
            return;
          }
          window.location.href = `tel:${phone}`;
        };
      });

      document.querySelectorAll('[data-action="whatsapp-hotel"]').forEach((btn) => {
        btn.onclick = (e) => {
          e.preventDefault();
          const wa = this.waDigits(settings.whatsapp);
          if (!wa) {
            this.showToast("Hotel WhatsApp number has not been added yet.");
            return;
          }
          const text = encodeURIComponent("Hello Hotel Royal Hills, Vasai! I would like to enquire about a stay.");
          window.open(`https://wa.me/${wa}?text=${text}`, "_blank", "noopener");
        };
      });
    },

    initNav() {
      const toggle = document.getElementById("nav-toggle");
      const links = document.getElementById("nav-links");
      if (toggle && links) {
        const closeMenu = () => {
          links.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.innerHTML = "&#9776;";
        };

        if (!links.querySelector(".nav-close-btn")) {
          const closeBar = document.createElement("div");
          closeBar.className = "nav-close-btn";
          closeBar.innerHTML = '<span>Menu</span><button type="button" class="nav-close-x" aria-label="Close menu">&times;</button>';
          closeBar.querySelector(".nav-close-x").addEventListener("click", closeMenu);
          links.prepend(closeBar);
        }

        toggle.addEventListener("click", () => {
          const isOpen = links.classList.toggle("open");
          toggle.setAttribute("aria-expanded", String(isOpen));
          toggle.innerHTML = isOpen ? "&times;" : "&#9776;";
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && links.classList.contains("open")) closeMenu();
        });
      }

      const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
      document.querySelectorAll(".nav-links a").forEach((a) => {
        const href = (a.getAttribute("href") || "").toLowerCase();
        if (href === currentFile) {
          a.classList.add("active");
        }
      });
    },

    initButtonAnimations() {
      document.addEventListener("pointerdown", (e) => {
        const target = e.target.closest(".btn, .pill-tab, .slider-btn, .floating-whatsapp");
        if (!target) return;
        target.classList.remove("is-pressed");
        void target.offsetWidth;
        target.classList.add("is-pressed");
      });
    },

    injectFloatingWhatsApp() {
      if (document.querySelector(".floating-whatsapp")) return;
      const a = document.createElement("a");
      a.href = "#";
      a.className = "floating-whatsapp";
      a.setAttribute("data-action", "whatsapp-hotel");
      a.setAttribute("aria-label", "Chat on WhatsApp");
      a.setAttribute("title", "WhatsApp Hotel Royal Hills");
      a.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.58-1.73A12.75 12.75 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.08 3.2 16.01 3.2zm0 23.36c-2.06 0-4.07-.55-5.83-1.6l-.42-.25-3.9 1.02 1.04-3.8-.27-.44a10.56 10.56 0 0 1-1.62-5.65c0-5.84 4.76-10.6 10.6-10.6 2.83 0 5.49 1.1 7.49 3.1a10.53 10.53 0 0 1 3.11 7.5c0 5.84-4.76 10.6-10.6 10.6zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z"/></svg>`;
      document.body.appendChild(a);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.HRH.initNav();
    window.HRH.injectFloatingWhatsApp();
    window.HRH.initButtonAnimations();
    window.HRH.applySettingsToDOM(window.HRH.getSettings());
  });
})();
