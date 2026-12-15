/**
 * Projects gallery v2 — filters + lightbox.
 * Uses data-*-v2 attributes so main.js [data-gallery] / [data-lightbox] no-ops.
 */
(() => {
  const gallery = document.querySelector("[data-gallery-v2]");
  if (!gallery) return;

  const filters = [...document.querySelectorAll("[data-filter-v2]")];
  const emptyEl = document.querySelector("[data-gallery-empty]");
  const toolbar = document.querySelector("[data-gallery-toolbar]");
  const lightbox = document.querySelector("[data-lightbox-v2]");
  const lightboxImg = document.querySelector("[data-lightbox-v2-img]");
  const lightboxCaption = document.querySelector("[data-lightbox-v2-caption]");
  const lightboxCounter = document.querySelector("[data-lightbox-v2-counter]");
  const closeBtn = document.querySelector("[data-lightbox-v2-close]");
  const prevBtn = document.querySelector("[data-lightbox-v2-prev]");
  const nextBtn = document.querySelector("[data-lightbox-v2-next]");
  const scrim = document.querySelector("[data-lightbox-v2-scrim]");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gridItems = () => [...gallery.querySelectorAll("[data-gallery-v2-item]")];
  const featuredButtons = [...document.querySelectorAll("[data-gallery-v2-featured]")];

  let visibleItems = gridItems();
  let currentIndex = 0;
  let lastFocus = null;
  let touchStartX = null;
  let touchStartY = null;
  let swipeActive = false;

  const focusableSelector =
    'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function getVisibleForLightbox() {
    return gridItems().filter((el) => !el.classList.contains("is-hidden") && !el.hidden);
  }

  function indexForProjectId(id) {
    if (!id) return -1;
    const visible = getVisibleForLightbox();
    const hit = visible.findIndex((el) => el.getAttribute("data-project-id") === id);
    if (hit >= 0) return hit;
    // Filtered out of current view — open against full grid so featured still works
    const all = gridItems();
    return all.findIndex((el) => el.getAttribute("data-project-id") === id);
  }

  function updateEmptyState(count) {
    if (!emptyEl) return;
    if (count === 0) {
      emptyEl.hidden = false;
      emptyEl.removeAttribute("hidden");
      gallery.setAttribute("aria-hidden", "true");
    } else {
      emptyEl.hidden = true;
      emptyEl.setAttribute("hidden", "");
      gallery.removeAttribute("aria-hidden");
    }
  }

  function applyFilter(value) {
    let shown = 0;
    gridItems().forEach((item, i) => {
      const cat = item.getAttribute("data-category");
      const show = value === "all" || cat === value;
      item.classList.toggle("is-hidden", !show);
      item.hidden = !show;
      if (show) {
        shown += 1;
        if (!reduceMotion) {
          item.classList.remove("is-enter");
          // reflow for restart
          void item.offsetWidth;
          item.style.animationDelay = `${Math.min(i, 8) * 40}ms`;
          item.classList.add("is-enter");
        }
      }
    });
    visibleItems = getVisibleForLightbox();
    updateEmptyState(shown);
  }

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-filter-v2") || "all";
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      applyFilter(value);
    });
  });

  // Sticky toolbar visual state
  if (toolbar && "IntersectionObserver" in window) {
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText = "height:1px;margin:0;padding:0;pointer-events:none;";
    toolbar.parentNode?.insertBefore(sentinel, toolbar);
    const io = new IntersectionObserver(
      ([entry]) => {
        toolbar.classList.toggle("is-stuck", entry && !entry.isIntersecting);
      },
      { threshold: [1] },
    );
    io.observe(sentinel);
  }

  function resolveHighRes(img) {
    if (!(img instanceof HTMLImageElement)) return { src: "", alt: "" };
    // Prefer currentSrc from <picture>; fall back to full jpeg path (strip size suffixes if present)
    let src = img.currentSrc || img.src || "";
    // If a responsive width variant was selected, try the base full-size jpeg sibling path
    const m = src.match(/\/images\/(.+?)(-\d+)?\.(avif|webp|jpe?g)(\?.*)?$/i);
    if (m) {
      const slug = m[1];
      // Keep currentSrc (already best for viewport); browser picked high-res when lightbox is large.
      // Also set src to the full-size jpeg as a reliable fallback decode path.
      const fullJpeg = `/images/${slug}.jpg`;
      return { src: src.includes(slug) ? src : fullJpeg, alt: img.alt || "", fullJpeg };
    }
    return { src, alt: img.alt || "", fullJpeg: src };
  }

  function updateCounter() {
    if (!lightboxCounter) return;
    const total = visibleItems.length;
    if (!total) {
      lightboxCounter.textContent = "";
      return;
    }
    lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
  }

  function showSlide(index, { fromSwipe = false, pool = null } = {}) {
    visibleItems = pool && pool.length ? pool : getVisibleForLightbox();
    if (!visibleItems.length || !lightbox) return;
    currentIndex = ((index % visibleItems.length) + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const img = item.querySelector("img");
    const resolved = resolveHighRes(img);

    if (lightboxImg instanceof HTMLImageElement) {
      if (!reduceMotion && !fromSwipe) {
        lightboxImg.style.opacity = "0.35";
      }
      // Prefer largest available: use full jpeg if currentSrc is a small derivative
      const prefer = resolved.fullJpeg && resolved.src.includes("-") ? resolved.fullJpeg : resolved.src;
      lightboxImg.src = prefer || resolved.src;
      lightboxImg.alt = resolved.alt;
      if (!reduceMotion) {
        requestAnimationFrame(() => {
          lightboxImg.style.opacity = "1";
        });
      } else {
        lightboxImg.style.opacity = "1";
      }
    }

    if (lightboxCaption) {
      lightboxCaption.textContent = item.getAttribute("data-caption") || "";
    }
    updateCounter();
  }

  function trapFocus(e) {
    if (!lightbox?.classList.contains("is-open") || e.key !== "Tab") return;
    const focusables = [...lightbox.querySelectorAll(focusableSelector)].filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    );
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

  function openLightbox(index, pool = null) {
    const items = pool && pool.length ? pool : getVisibleForLightbox();
    if (!items.length || !lightbox) return;
    lastFocus = document.activeElement;
    showSlide(index, { pool: items });
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeydown);
    closeBtn?.focus();
  }

  function closeLightbox() {
    if (!lightbox?.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKeydown);
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  }

  function onKeydown(e) {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showSlide(currentIndex - 1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      showSlide(currentIndex + 1);
      return;
    }
    trapFocus(e);
  }

  // Grid items
  gridItems().forEach((item) => {
    item.addEventListener("click", () => {
      const pool = getVisibleForLightbox();
      const index = pool.indexOf(item);
      openLightbox(Math.max(0, index), pool);
    });
  });

  // Featured strip → open matching grid project (no duplicate slides)
  featuredButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-gallery-v2-featured");
      const filtered = getVisibleForLightbox();
      let index = filtered.findIndex((el) => el.getAttribute("data-project-id") === id);
      let pool = filtered;
      if (index < 0) {
        pool = gridItems();
        index = indexForProjectId(id);
      }
      if (index < 0) return;
      openLightbox(index, pool);
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => showSlide(currentIndex + 1));
  scrim?.addEventListener("click", closeLightbox);

  // Touch swipe (horizontal, ignore vertical scroll)
  lightbox?.addEventListener(
    "touchstart",
    (e) => {
      const t = e.changedTouches[0];
      touchStartX = t?.screenX ?? null;
      touchStartY = t?.screenY ?? null;
      swipeActive = true;
      lightbox.classList.add("is-swiping");
    },
    { passive: true },
  );

  lightbox?.addEventListener(
    "touchend",
    (e) => {
      if (!swipeActive || touchStartX == null || touchStartY == null) return;
      const t = e.changedTouches[0];
      const dx = (t?.screenX ?? touchStartX) - touchStartX;
      const dy = (t?.screenY ?? touchStartY) - touchStartY;
      lightbox.classList.remove("is-swiping");
      swipeActive = false;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy)) return;
      showSlide(currentIndex + (dx < 0 ? 1 : -1), { fromSwipe: true });
    },
    { passive: true },
  );

  lightbox?.addEventListener(
    "touchcancel",
    () => {
      swipeActive = false;
      touchStartX = null;
      touchStartY = null;
      lightbox.classList.remove("is-swiping");
    },
    { passive: true },
  );

  visibleItems = getVisibleForLightbox();
  updateEmptyState(gridItems().filter((el) => !el.hidden).length);
})();
