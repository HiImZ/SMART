(() => {
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  const menuClose = document.querySelector("[data-menu-close]");

  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  let lastFocused = null;

  const openMenu = () => {
    if (!mobileNav || !menuToggle) return;
    lastFocused = document.activeElement;
    mobileNav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    const firstLink = mobileNav.querySelector("a, button");
    firstLink?.focus();
  };

  const closeMenu = () => {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  };

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    open ? closeMenu() : openMenu();
  });
  menuClose?.addEventListener("click", closeMenu);
  mobileNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeLightbox();
    }
    if (mobileNav?.classList.contains("is-open") && e.key === "Tab") {
      const focusables = [...mobileNav.querySelectorAll("a, button")];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-inview"));
  }

  // Quote forms
  document.querySelectorAll("[data-quote-form]").forEach((form) => {
    if (!(form instanceof HTMLFormElement)) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll(".field").forEach((field) => {
        const input = field.querySelector("input, select, textarea");
        if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement))
          return;
        if (input.type === "file") return;
        const ok = input.checkValidity();
        field.classList.toggle("is-invalid", !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        form.querySelector(".field.is-invalid input, .field.is-invalid select, .field.is-invalid textarea")?.focus();
        return;
      }

      const demo = form.dataset.demoMode === "true";
      const endpoint = form.dataset.endpoint || "";
      if (!demo && endpoint) {
        try {
          const data = new FormData(form);
          await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        } catch (_) {
          /* still show success UI in soft-fail demo contexts */
        }
      }

      form.classList.add("is-success");
      const success = form.querySelector("[data-form-success]");
      success?.classList.add("is-visible");
      if (success instanceof HTMLElement) success.focus();
    });
  });

  // Prefill service from query string
  const params = new URLSearchParams(window.location.search);
  const service = params.get("service");
  if (service) {
    document.querySelectorAll('select[name="service"]').forEach((sel) => {
      if (sel instanceof HTMLSelectElement) {
        const match = [...sel.options].find((o) => o.value.toLowerCase() === service.toLowerCase());
        if (match) sel.value = match.value;
      }
    });
  }

  // Gallery filters + lightbox
  const gallery = document.querySelector("[data-gallery]");
  const filters = document.querySelectorAll("[data-filter]");
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = document.querySelector("[data-lightbox-img]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  let items = [...document.querySelectorAll("[data-gallery-item]")];
  let currentIndex = 0;

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-filter") || "all";
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      items.forEach((item) => {
        const cat = item.getAttribute("data-category");
        const show = value === "all" || cat === value;
        item.hidden = !show;
        item.style.display = show ? "" : "none";
      });
      items = [...document.querySelectorAll("[data-gallery-item]")].filter((el) => !el.hidden);
    });
  });

  const openLightbox = (index) => {
    items = [...document.querySelectorAll("[data-gallery-item]")].filter((el) => !el.hidden);
    if (!items.length || !lightbox) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    const img = item.querySelector("img");
    if (lightboxImg instanceof HTMLImageElement && img instanceof HTMLImageElement) {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxCaption) lightboxCaption.textContent = item.getAttribute("data-caption") || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightbox.querySelector("[data-lightbox-close]")?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  items.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  document.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox);
  document.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => openLightbox(currentIndex - 1));
  document.querySelector("[data-lightbox-next]")?.addEventListener("click", () => openLightbox(currentIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Touch swipe for lightbox
  let touchX = null;
  lightbox?.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0]?.screenX ?? null;
    },
    { passive: true },
  );
  lightbox?.addEventListener(
    "touchend",
    (e) => {
      if (touchX == null) return;
      const dx = (e.changedTouches[0]?.screenX ?? touchX) - touchX;
      if (Math.abs(dx) > 50) openLightbox(currentIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    },
    { passive: true },
  );

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
  });
})();
