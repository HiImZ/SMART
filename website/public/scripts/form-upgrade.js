(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const formatBytes = (bytes) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const fieldControl = (field) =>
    field.querySelector(
      "input:not([type='file']):not([type='hidden']):not([type='radio']):not([type='checkbox']), select, textarea, input[data-service-value]",
    );

  const setFieldValidity = (field, ok) => {
    field.classList.toggle("is-invalid", !ok);
    field.classList.toggle("is-valid", ok);
    const control = fieldControl(field);
    if (control) {
      control.setAttribute("aria-invalid", ok ? "false" : "true");
    }
  };

  const validateField = (field, { showEmpty = true } = {}) => {
    const serviceInput = field.querySelector("[data-service-value]");
    if (serviceInput instanceof HTMLInputElement) {
      const ok = Boolean(serviceInput.value);
      if (!showEmpty && !serviceInput.value) {
        field.classList.remove("is-invalid", "is-valid");
        return true;
      }
      setFieldValidity(field, ok);
      return ok;
    }

    const control = fieldControl(field);
    if (
      !(
        control instanceof HTMLInputElement ||
        control instanceof HTMLSelectElement ||
        control instanceof HTMLTextAreaElement
      )
    ) {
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
      if (field.hasAttribute("hidden")) return;
      const ok = validateField(field, { showEmpty: true });
      if (!ok) {
        valid = false;
        if (!firstInvalid) {
          const serviceChip = field.querySelector("[data-service-chip]");
          firstInvalid = serviceChip || fieldControl(field);
        }
      }
    });
    if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
    return valid;
  };

  const initServiceChips = (form) => {
    const chips = [...form.querySelectorAll("[data-service-chip]")];
    const valueInput = form.querySelector("[data-service-value]");
    if (!chips.length || !(valueInput instanceof HTMLInputElement)) return;

    const sync = (value) => {
      valueInput.value = value;
      chips.forEach((chip) => {
        const selected = chip.getAttribute("data-value") === value;
        chip.classList.toggle("is-selected", selected);
        chip.setAttribute("aria-pressed", selected ? "true" : "false");
      });
      const field = valueInput.closest(".field");
      if (field) validateField(field, { showEmpty: Boolean(value) });
    };

    if (valueInput.value) sync(valueInput.value);

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const value = chip.getAttribute("data-value") || "";
        sync(value);
      });
    });
  };

  const initContactPreference = (form) => {
    const radios = [...form.querySelectorAll('input[name="preferredContact"]')];
    const emailField = form.querySelector("[data-email-field]");
    const emailInput = emailField?.querySelector('input[type="email"]');
    if (!radios.length || !(emailField instanceof HTMLElement)) return;

    const sync = () => {
      const selected = radios.find((r) => r instanceof HTMLInputElement && r.checked);
      const wantsEmail = selected instanceof HTMLInputElement && selected.value === "Email";
      emailField.hidden = !wantsEmail;
      if (emailInput instanceof HTMLInputElement) {
        emailInput.required = wantsEmail;
        if (!wantsEmail) {
          emailField.classList.remove("is-invalid", "is-valid");
          emailInput.removeAttribute("aria-invalid");
        }
      }
    };

    radios.forEach((radio) => radio.addEventListener("change", sync));
    sync();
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

      const label =
        steps[current]?.querySelector(".form-progress__label")?.textContent?.trim() ||
        `Step ${current + 1}`;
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
      if (!control || control.hasAttribute("data-service-value")) return;
      control.addEventListener("blur", () =>
        validateField(field, { showEmpty: Boolean(control.value) || control.required }),
      );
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

    initServiceChips(form);
    initContactPreference(form);
    initPhotoDrop(form);
    setStep(0, { focus: false });
  };

  document.querySelectorAll("[data-form-upgrade]").forEach(initForm);
})();
