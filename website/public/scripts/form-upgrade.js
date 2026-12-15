(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const formatBytes = (bytes) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const fieldControl = (field) =>
    field.querySelector("input:not([type='file']):not([type='hidden']), select, textarea");

  const setFieldValidity = (field, ok) => {
    field.classList.toggle("is-invalid", !ok);
    field.classList.toggle("is-valid", ok);
    const control = fieldControl(field);
    if (control) {
      control.setAttribute("aria-invalid", ok ? "false" : "true");
    }
  };

  const validateField = (field, { showEmpty = true } = {}) => {
    const control = fieldControl(field);
    if (!(control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement)) {
      return true;
    }
    if (!showEmpty && !control.value) {
      field.classList.remove("is-invalid", "is-valid");
      control.removeAttribute("aria-invalid");
      return true;
    }
    const ok = control.checkValidity();
    setFieldValidity(field, ok);
    return ok;
  };

  const validatePanel = (panel) => {
    let valid = true;
    let firstInvalid = null;
    panel.querySelectorAll(".field").forEach((field) => {
      const ok = validateField(field, { showEmpty: true });
      if (!ok) {
        valid = false;
        if (!firstInvalid) firstInvalid = fieldControl(field);
      }
    });
    if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
    return valid;
  };

  const initPhotoDrop = (form) => {
    const wrap = form.querySelector("[data-photo-drop]");
    if (!wrap) return;
    const input = wrap.querySelector("[data-photo-input]");
    const zone = wrap.querySelector("[data-photo-zone]");
    const nameEl = wrap.querySelector("[data-photo-name]");
    const sizeEl = wrap.querySelector("[data-photo-size]");
    const thumb = wrap.querySelector("[data-photo-thumb]");
    const clearBtn = wrap.querySelector("[data-photo-clear]");
    if (!(input instanceof HTMLInputElement)) return;

    let objectUrl = "";

    const clearPreview = () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = "";
      wrap.classList.remove("has-file");
      if (nameEl) nameEl.textContent = "";
      if (sizeEl) sizeEl.textContent = "";
      if (thumb instanceof HTMLImageElement) {
        thumb.removeAttribute("src");
        thumb.hidden = true;
      }
    };

    const showFile = (file) => {
      if (!file) {
        clearPreview();
        return;
      }
      wrap.classList.add("has-file");
      if (nameEl) nameEl.textContent = file.name;
      if (sizeEl) sizeEl.textContent = formatBytes(file.size);
      if (thumb instanceof HTMLImageElement && file.type.startsWith("image/")) {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = URL.createObjectURL(file);
        thumb.src = objectUrl;
        thumb.hidden = false;
      } else if (thumb instanceof HTMLImageElement) {
        thumb.hidden = true;
      }
    };

    const assignFile = (file) => {
      if (!file) {
        input.value = "";
        clearPreview();
        return;
      }
      try {
        const transfer = new DataTransfer();
        transfer.items.add(file);
        input.files = transfer.files;
      } catch (_) {
        /* older browsers: click-to-select still works */
      }
      showFile(file);
    };

    zone?.addEventListener("click", () => input.click());
    zone?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        input.click();
      }
    });

    input.addEventListener("change", () => {
      showFile(input.files?.[0] || null);
    });

    clearBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      assignFile(null);
      input.focus();
    });

    ["dragenter", "dragover"].forEach((type) => {
      wrap.addEventListener(type, (e) => {
        e.preventDefault();
        e.stopPropagation();
        wrap.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach((type) => {
      wrap.addEventListener(type, (e) => {
        e.preventDefault();
        e.stopPropagation();
        wrap.classList.remove("is-dragover");
      });
    });
    wrap.addEventListener("drop", (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith("image/")) assignFile(file);
    });
  };

  const initForm = (form) => {
    if (!(form instanceof HTMLFormElement) || form.dataset.upgradeReady === "true") return;
    form.dataset.upgradeReady = "true";

    const panels = [...form.querySelectorAll("[data-form-panel]")];
    const steps = [...form.querySelectorAll("[data-progress-step]")];
    const status = form.querySelector("[data-progress-status]");
    const backBtn = form.querySelector("[data-form-back]");
    const nextBtn = form.querySelector("[data-form-next]");
    const submitBtn = form.querySelector("[data-form-submit]");
    const total = panels.length || 1;
    let current = 0;

    const announce = (message) => {
      if (!(status instanceof HTMLElement)) return;
      status.textContent = message;
    };

    const setStep = (index, { focus = true } = {}) => {
      current = Math.max(0, Math.min(total - 1, index));
      panels.forEach((panel, i) => {
        const active = i === current;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
        panel.setAttribute("aria-hidden", active ? "false" : "true");
      });
      steps.forEach((step, i) => {
        step.classList.toggle("is-active", i === current);
        step.classList.toggle("is-complete", i < current);
        step.setAttribute("aria-current", i === current ? "step" : "false");
      });
      if (backBtn instanceof HTMLElement) {
        backBtn.hidden = current === 0;
        backBtn.setAttribute("aria-hidden", current === 0 ? "true" : "false");
      }
      if (nextBtn instanceof HTMLElement) {
        nextBtn.hidden = current === total - 1;
      }
      if (submitBtn instanceof HTMLElement) {
        submitBtn.hidden = current !== total - 1;
      }

      const label = steps[current]?.querySelector(".form-progress__label")?.textContent?.trim() || `Step ${current + 1}`;
      announce(`Step ${current + 1} of ${total}: ${label}`);

      if (focus) {
        const activePanel = panels[current];
        const heading = activePanel?.querySelector(".form-panel__title");
        if (heading instanceof HTMLElement) {
          if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        } else {
          fieldControl(activePanel?.querySelector(".field"))?.focus({ preventScroll: true });
        }
        const nav = form.querySelector(".form-nav");
        if (nav instanceof HTMLElement) {
          nav.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
        }
      }
    };

    form.querySelectorAll(".field").forEach((field) => {
      const control = fieldControl(field);
      if (!control) return;
      control.addEventListener("blur", () => validateField(field, { showEmpty: Boolean(control.value) || control.required }));
      control.addEventListener("input", () => {
        if (field.classList.contains("is-invalid") || control.value) {
          validateField(field, { showEmpty: false });
        }
      });
      control.addEventListener("change", () => validateField(field, { showEmpty: true }));
    });

    nextBtn?.addEventListener("click", () => {
      const panel = panels[current];
      if (!panel || !validatePanel(panel)) return;
      setStep(current + 1);
    });

    backBtn?.addEventListener("click", () => setStep(current - 1));

    form.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Enter") return;
        const target = e.target;
        if (!(target instanceof HTMLElement)) return;
        if (target.tagName === "TEXTAREA") return;
        if (current < total - 1) {
          e.preventDefault();
          nextBtn?.dispatchEvent(new Event("click", { bubbles: true }));
        }
      },
      true,
    );

    // Take over submit so we can show loading + keep demo/endpoint behavior without racing main.js
    form.addEventListener(
      "submit",
      async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();

        for (let i = 0; i < panels.length; i += 1) {
          if (!validatePanel(panels[i])) {
            setStep(i);
            return;
          }
        }

        if (submitBtn instanceof HTMLButtonElement) {
          submitBtn.classList.add("is-loading");
          submitBtn.disabled = true;
          submitBtn.setAttribute("aria-busy", "true");
        }

        const demo = form.dataset.demoMode === "true";
        const endpoint = form.dataset.endpoint || "";
        const minWait = reduceMotion ? 0 : 550;
        const started = performance.now();

        if (!demo && endpoint) {
          try {
            const data = new FormData(form);
            await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
          } catch (_) {
            /* soft-fail: still show confirmation UI */
          }
        } else if (minWait) {
          await new Promise((r) => setTimeout(r, minWait));
        }

        const elapsed = performance.now() - started;
        if (elapsed < minWait) {
          await new Promise((r) => setTimeout(r, minWait - elapsed));
        }

        form.classList.add("is-success");
        const success = form.querySelector("[data-form-success]");
        success?.classList.add("is-visible");
        if (success instanceof HTMLElement) {
          success.focus({ preventScroll: true });
          success.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
        }
        announce("Request received");
      },
      true,
    );

    initPhotoDrop(form);
    setStep(0, { focus: false });
  };

  document.querySelectorAll("[data-form-upgrade]").forEach(initForm);
})();
